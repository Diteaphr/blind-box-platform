import mock from "@/lib/mock.json";

export type Brand = {
  id: string;
  name: string;
  display_name?: string;
};

export type Series = {
  id: string;
  brand_id: string;
  name: string;
  cover_image_url?: string;
};

export type Item = {
  id: string;
  series_id: string;
  name: string;
  image_url?: string;
  official_price?: number;
  rarity?: string;
};

export function getMockData() {
  return mock as unknown as {
    brands: Brand[];
    series: Series[];
    items: Item[];
  };
}

export function getBrands() {
  return getMockData().brands;
}

export function getSeriesByBrand(brandId: string) {
  return getMockData().series.filter((s) => s.brand_id === brandId);
}

export function getItemsBySeries(seriesId: string) {
  return getMockData().items.filter((i) => i.series_id === seriesId);
}

export function getItemById(itemId: string) {
  return getMockData().items.find((i) => i.id === itemId) ?? null;
}

