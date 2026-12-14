import { Injectable } from '@angular/core';
import { CATALOG_ITEMS } from '../data/catalog.data';

export interface BoatModel {
  slug: string;
  name: string;
  img: string;
  photos?: string[];
  length: string;
  capacity: string;
  material: string;
  description?: string;
  specs?: { label: string; value: string }[];
  badge?: string;
  type?: string;
  intro?: string;
  registryNote?: string;
}

@Injectable({ providedIn: 'root' })
export class CatalogService {
  readonly models: BoatModel[] = CATALOG_ITEMS;

  public getBySlug(slug: string): BoatModel | undefined {
    return this.models.find(m => m.slug === slug);
  }
}
