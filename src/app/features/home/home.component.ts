import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { MatIconModule } from '@angular/material/icon';

interface Category { id: number; uniqueId?: string; name?: string; }
interface Product {
  id: number; uniqueId: string; name: string;
  latestPrice?: { price?: number };
  defaultImage?: { filepath: string };
  category?: { name?: string };
  owner?: { firstName?: string; lastName?: string };
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, MatIconModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {
  keywords = '';
  categories: Category[] = [];
  featuredProducts: Product[] = [];

  /** Category-name → image mapping using real product photos */
  readonly categoryImageMap: Record<string, string> = {
    'Wheat':       'assets/img/categories/wheat.jpg',
    'Rice':        'assets/img/categories/rice.jpg',
    'Maize':       'assets/img/categories/maize.jpg',
    'Oilseeds':    'assets/img/categories/oilseeds.jpg',
    'Pulses':      'assets/img/categories/pulses.jpg',
    'Spices':      'assets/img/farming/DSCN0328.JPG',
    'Dry Fruits':  'assets/img/categories/oilseeds.jpg',
    'Vegetables':  'assets/img/categories/vegetables.jpg',
    'Cereals':     'assets/img/categories/wheat.jpg',
  };

  /** Generic fallbacks when no named mapping exists */
  private readonly fallbackImages = [
    'assets/img/categories/grains.jpg',
    'assets/img/categories/field.jpg',
    'assets/img/farming/DSCN0393.JPG',
    'assets/img/farming/DSCN0388.JPG',
    'assets/img/farming/DSCN0250.JPG',
  ];

  readonly badgeClasses = ['badge-purple', 'badge-blue', 'badge-green', 'badge-red', 'badge-orange', 'badge-teal'];

  readonly popularProducts = [
    { name: 'Top 100 products',  desc: 'Most searched products and their reviews', icon: 'star',         color: '#1abc9c' },
    { name: 'Cereals & Pulses',  desc: 'Best quality staple food with great nutrients', icon: 'grain',    color: '#e74c3c' },
    { name: 'Dry Fruits',        desc: 'Keeps diseases away, improves hemoglobin',  icon: 'eco',          color: '#795548' },
    { name: 'Spices & Herbs',    desc: 'Best taste of India from the producers',    icon: 'spa',          color: '#72c02c' },
    { name: 'Vegetables',        desc: 'Fresh vegetables delivered from farmers',   icon: 'local_florist', color: '#2d2d2d' },
  ];

  readonly popularSearch = [
    { name: 'Cereals & Pulses', pct: 88 },
    { name: 'Dry Fruits',       pct: 76 },
    { name: 'Spices & Herbs',   pct: 97 },
  ];

  readonly tags = ['Wheat', 'Rice', 'Pigeon pea', 'Red lentils', 'Green gram', 'Almonds', 'Elaichi'];

  constructor(private router: Router, private http: HttpClient) {}

  ngOnInit(): void {
    this.http.get<any>('categories/').subscribe({
      next: res => { this.categories = Array.isArray(res) ? res : (res.data || []); }
    });
    this.http.get<any>('products/all', { params: { page: 0, pageSize: 8 } }).subscribe({
      next: res => { this.featuredProducts = res.data || []; }
    });
  }

  search(): void {
    if (this.keywords.trim()) {
      this.router.navigate(['/search/grid/product', this.keywords]);
    }
  }

  searchTag(tag: string): void {
    this.router.navigate(['/search/grid/product', tag]);
  }

  searchByCategory(category: Category): void {
    this.router.navigate(['/search/grid-category/product', category.uniqueId || category.id]);
  }

  getImageUrl(p: Product): string {
    if (p.defaultImage?.filepath) return p.defaultImage.filepath;
    // Use category-appropriate fallback image
    const catName = p.category?.name;
    return (catName && this.categoryImageMap[catName])
      ? this.categoryImageMap[catName]
      : 'assets/img/categories/wheat.jpg';
  }

  getCategoryImage(index: number, name?: string): string {
    if (name && this.categoryImageMap[name]) {
      return this.categoryImageMap[name];
    }
    return this.fallbackImages[index % this.fallbackImages.length];
  }

  getBadgeClass(index: number): string {
    return this.badgeClasses[index % this.badgeClasses.length];
  }

  getCategoryDesc(name?: string): string {
    const map: Record<string, string> = {
      'Wheat': 'Top quality wheat from Punjab, Haryana, UP and MP.',
      'Rice':  'Basmati, non-basmati and parboiled varieties from across India.',
      'Maize': 'Yellow and white maize for feed and starch industries.',
      'Oilseeds': 'Soybean, groundnut, sunflower and mustard seeds.',
      'Pulses': 'Chana, moong, masoor, tur dal and more.',
    };
    return (name && map[name]) || 'Fresh produce directly from Indian farmers.';
  }
}
