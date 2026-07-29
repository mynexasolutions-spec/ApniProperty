import { createPublicClient, createAdminClient } from "@/lib/supabase/server";

const MEDIA_SELECT =
  "id, media_type, cloudinary_public_id, secure_url, width, height, duration, sort_order";

// properties <-> property_media has two FK paths (property_media.property_id,
// and properties.cover_media_id), so PostgREST needs the FK name to disambiguate.
const MEDIA_EMBED = `property_media!property_media_property_id_fkey(${MEDIA_SELECT})`;

export async function getFilteredProperties(searchParams = {}) {
  const supabase = createPublicClient();
  const page = Number(searchParams.page) || 1;
  const pageSize = 9;
  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;

  let query = supabase
    .from("properties")
    .select(`*, ${MEDIA_EMBED}`, { count: "exact" })
    .eq("status", "published");

  if (searchParams.search) {
    const term = searchParams.search.trim().replace(/[,()%]/g, "");
    if (term) {
      query = query.or(
        `title.ilike.%${term}%,location_area.ilike.%${term}%,location_city.ilike.%${term}%`
      );
    }
  }
  if (searchParams.category) query = query.eq("category", searchParams.category);
  if (searchParams.location_state) query = query.eq("location_state", searchParams.location_state);
  if (searchParams.location_city) query = query.eq("location_city", searchParams.location_city);
  if (searchParams.location_area) query = query.eq("location_area", searchParams.location_area);
  if (searchParams.registry_status)
    query = query.eq("registry_status", searchParams.registry_status);
  if (searchParams.emi === "true") query = query.eq("emi_available", true);
  if (searchParams.min_price) query = query.gte("rate_per_sqft", Number(searchParams.min_price));
  if (searchParams.max_price) query = query.lte("rate_per_sqft", Number(searchParams.max_price));
  if (searchParams.min_area) query = query.gte("area_sqft", Number(searchParams.min_area));
  if (searchParams.max_area) query = query.lte("area_sqft", Number(searchParams.max_area));

  const sort = searchParams.sort || "newest";
  if (sort === "price_asc") query = query.order("rate_per_sqft", { ascending: true });
  else if (sort === "price_desc") query = query.order("rate_per_sqft", { ascending: false });
  else if (sort === "area_desc") query = query.order("area_sqft", { ascending: false });
  else query = query.order("created_at", { ascending: false });

  query = query.range(from, to);

  const { data, count, error } = await query;
  if (error) throw new Error(error.message);

  return {
    properties: (data || []).map(sortMedia),
    total: count || 0,
    page,
    pageSize,
    totalPages: Math.max(1, Math.ceil((count || 0) / pageSize)),
  };
}

export async function getFeaturedProperties(limit = 8) {
  const supabase = createPublicClient();

  const { data, error } = await supabase
    .from("properties")
    .select(`*, ${MEDIA_EMBED}`)
    .eq("status", "published")
    .eq("is_featured", true)
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error) throw new Error(error.message);
  return (data || []).map(sortMedia);
}

// Admin-only: every listing with just the fields the "Featured Properties"
// picker needs, featured ones first so the current selection is on top.
export async function getPropertiesForFeaturedPicker() {
  const supabase = createAdminClient();

  const { data, error } = await supabase
    .from("properties")
    .select(
      `id, title, slug, category, status, location_area, location_city, total_price, rate_per_sqft, is_featured, cover_media_id, ${MEDIA_EMBED}`
    )
    .order("is_featured", { ascending: false })
    .order("updated_at", { ascending: false });

  if (error) {
    console.warn("getPropertiesForFeaturedPicker:", error.message);
    return [];
  }
  return (data || []).map(sortMedia);
}

export async function getPropertyBySlug(slug) {
  if (!slug) return null;
  const supabase = createPublicClient();

  const { data, error } = await supabase
    .from("properties")
    .select(`*, ${MEDIA_EMBED}`)
    .eq("slug", slug)
    .maybeSingle();

  if (error) throw new Error(error.message);
  return data ? sortMedia(data) : null;
}

export async function getRelatedProperties(property, limit = 4) {
  if (!property) return [];
  const supabase = createPublicClient();

  let query = supabase
    .from("properties")
    .select(`*, ${MEDIA_EMBED}`)
    .neq("id", property.id);

  if (property.category) {
    query = query.eq("category", property.category);
  }

  const { data, error } = await query.limit(limit);

  if (error) throw new Error(error.message);
  return (data || []).map(sortMedia);
}

export async function getDistinctLocations() {
  const supabase = createPublicClient();

  const { data, error } = await supabase
    .from("properties")
    .select("location_area")
    .eq("status", "published");

  if (error) throw new Error(error.message);

  const counts = new Map();
  (data || []).forEach(({ location_area }) => {
    counts.set(location_area, (counts.get(location_area) || 0) + 1);
  });

  return Array.from(counts.entries()).map(([location_area, count]) => ({
    location_area,
    count,
  }));
}

export async function getLocationHierarchy() {
  const supabase = createPublicClient();

  const { data, error } = await supabase
    .from("properties")
    .select("location_state, location_city, location_area")
    .eq("status", "published");

  if (error) throw new Error(error.message);

  const states = new Map();
  for (const row of data || []) {
    const state = row.location_state;
    const city = row.location_city;
    const area = row.location_area;

    if (!states.has(state)) states.set(state, new Map());
    const cities = states.get(state);

    if (!cities.has(city)) cities.set(city, new Map());
    const areas = cities.get(city);

    areas.set(area, (areas.get(area) || 0) + 1);
  }

  return Array.from(states.entries())
    .map(([state, cities]) => ({
      state,
      cities: Array.from(cities.entries())
        .map(([city, areas]) => ({
          city,
          areas: Array.from(areas.entries())
            .map(([area, count]) => ({ area, count }))
            .sort((a, b) => a.area.localeCompare(b.area)),
        }))
        .sort((a, b) => a.city.localeCompare(b.city)),
    }))
    .sort((a, b) => a.state.localeCompare(b.state));
}

export async function getSiteStats() {
  const supabase = createPublicClient();

  const [{ count: totalProperties }, { data: rows }] = await Promise.all([
    supabase
      .from("properties")
      .select("id", { count: "exact", head: true })
      .eq("status", "published"),
    supabase
      .from("properties")
      .select("location_area, category")
      .eq("status", "published"),
  ]);

  const locations = new Set((rows || []).map((r) => r.location_area));
  const categories = new Set((rows || []).map((r) => r.category));

  return {
    totalProperties: totalProperties || 0,
    totalLocations: locations.size,
    totalCategories: categories.size,
  };
}

function sortMedia(property) {
  return {
    ...property,
    property_media: [...(property.property_media || [])].sort(
      (a, b) => a.sort_order - b.sort_order
    ),
  };
}
