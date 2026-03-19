import { Component, OnInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { HttpClient, HttpParams } from '@angular/common/http';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Product, PagedResponse } from '../../../shared/models';

interface Category { uniqueId: string; name: string; }

interface FilterRange {
  label: string;
  from: number | null;
  to: number | null;
}

interface SortOption {
  label: string;
  field: string;
  dir: string;
}

@Component({
  selector: 'app-product-grid-search',
  standalone: true,
  imports: [
    CommonModule, FormsModule, RouterModule,
    MatIconModule, MatProgressSpinnerModule, MatTooltipModule
  ],
  templateUrl: './product-grid.component.html',
  styleUrls: ['./product-grid.component.scss']
})
export class ProductGridSearchComponent implements OnInit {
  products: Product[] = [];
  filteredProducts: Product[] = [];
  keyword = '';
  loading = false;
  pageNumber = 0;
  pageSize = 12;
  totalPage = 0;
  totalRecords = 0;
  pages: number[] = [];

  // Categories
  categories: Category[] = [];
  selectedCategoryId = '';

  // Sort
  sortOptions: SortOption[] = [
    { label: 'Name (A–Z)',          field: 'name',               dir: 'asc'  },
    { label: 'Name (Z–A)',          field: 'name',               dir: 'desc' },
    { label: 'Price: Low to High',  field: 'latestPrice.price',  dir: 'asc'  },
    { label: 'Price: High to Low',  field: 'latestPrice.price',  dir: 'desc' },
    { label: 'Qty: Low to High',    field: 'quantity.quantity',  dir: 'asc'  },
    { label: 'Qty: High to Low',    field: 'quantity.quantity',  dir: 'desc' }
  ];
  selectedSortIndex = 0;

  pageSizeOptions = [12, 24, 36];

  // Client-side filters
  priceRanges: FilterRange[] = [
    { label: 'Below ₹1,000',       from: null,  to: 1000  },
    { label: '₹1,000 – ₹5,000',   from: 1000,  to: 5000  },
    { label: '₹5,000 – ₹20,000',  from: 5000,  to: 20000 },
    { label: '₹20,000 & above',    from: 20000, to: null  }
  ];
  selectedPriceIndex: number | null = null;

  quantityRanges: FilterRange[] = [
    { label: 'Below 100',      from: null, to: 100  },
    { label: '100 – 500',      from: 100,  to: 500  },
    { label: '500 – 1,000',    from: 500,  to: 1000 },
    { label: '1,000 & above',  from: 1000, to: null }
  ];
  selectedQuantityIndex: number | null = null;

  // Accordion open state
  sections: Record<string, boolean> = { categories: true, price: true, quantity: true };

  // Mobile sidebar toggle
  sidebarOpen = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient
  ) {}

  ngOnInit(): void {
    this.loadCategories();
    this.route.params.subscribe(params => {
      if (params['keywords']) this.keyword = params['keywords'] === 'all' ? '' : params['keywords'];
      if (params['uniqueId']) this.selectedCategoryId = params['uniqueId'];
      this.load();
    });
    this.route.queryParams.subscribe(q => {
      if (q['keywords'])   this.keyword = q['keywords'];
      if (q['categoryId']) this.selectedCategoryId = q['categoryId'];
    });
  }

  loadCategories(): void {
    this.http.get<any>('categories/').subscribe({
      next: res => { this.categories = Array.isArray(res) ? res : (res.data || []); }
    });
  }

  load(): void {
    this.loading = true;
    const opt = this.sortOptions[this.selectedSortIndex];
    let params = new HttpParams()
      .set('page', this.pageNumber)
      .set('pageSize', this.pageSize)
      .set('sortFields', opt.field)
      .set('direction', opt.dir);
    if (this.keyword)            params = params.set('keyword', this.keyword);
    if (this.selectedCategoryId) params = params.set('categoryId', this.selectedCategoryId);

    this.http.get<PagedResponse<Product>>('products/all', { params }).subscribe({
      next: res => {
        this.products = res.data || [];
        this.totalRecords = res.recordsTotal || 0;
        this.totalPage = Math.ceil(this.totalRecords / this.pageSize);
        this.pages = Array.from({ length: this.totalPage }, (_, i) => i + 1);
        this.applyClientFilters();
        this.loading = false;
      },
      error: () => { this.loading = false; }
    });
  }

  applyClientFilters(): void {
    let items = [...this.products];

    if (this.selectedPriceIndex !== null) {
      const r = this.priceRanges[this.selectedPriceIndex];
      items = items.filter(p => {
        const v = p.latestPrice?.price ?? 0;
        if (r.from !== null && v < r.from) return false;
        if (r.to   !== null && v >= r.to)  return false;
        return true;
      });
    }

    if (this.selectedQuantityIndex !== null) {
      const r = this.quantityRanges[this.selectedQuantityIndex];
      items = items.filter(p => {
        const v = p.quantity?.quantity ?? 0;
        if (r.from !== null && v < r.from) return false;
        if (r.to   !== null && v >= r.to)  return false;
        return true;
      });
    }

    this.filteredProducts = items;
  }

  filterByCategory(id: string): void {
    this.selectedCategoryId = this.selectedCategoryId === id ? '' : id;
    this.pageNumber = 0;
    this.load();
  }

  onSortChange(): void   { this.pageNumber = 0; this.load(); }
  onPageSizeChange(): void { this.pageNumber = 0; this.load(); }
  filterResults(): void  { this.applyClientFilters(); }

  resetFilters(): void {
    this.selectedCategoryId   = '';
    this.selectedPriceIndex   = null;
    this.selectedQuantityIndex = null;
    this.selectedSortIndex    = 0;
    this.pageNumber = 0;
    this.load();
  }

  search(): void   { this.pageNumber = 0; this.load(); }
  prevPage(): void { if (this.pageNumber > 0) { this.pageNumber--; this.load(); } }
  nextPage(): void { if (this.pageNumber + 1 < this.totalPage) { this.pageNumber++; this.load(); } }
  moveTo(p: number): void { this.pageNumber = p - 1; this.load(); }

  switchView(view: 'list' | 'grid'): void {
    const seg = view === 'list' ? 'search/list/product' : 'search/grid/product';
    this.router.navigate(['/' + seg, this.keyword || 'all']);
  }

  toggleSection(s: string): void { this.sections[s] = !this.sections[s]; }

  getImageUrl(p: Product): string {
    return p.defaultImage?.filepath || 'assets/img/farming/DSCN0393.JPG';
  }

  /** Safely display quantity — API sometimes returns unit as an object */
  getQtyDisplay(p: Product): string {
    const qty = p.quantity?.quantity;
    const unit = p.quantity?.unit;
    if (!qty && qty !== 0) return '';
    const unitStr = typeof unit === 'string' ? unit : (unit as any)?.name || (unit as any)?.symbol || '';
    return unitStr ? `${qty} ${unitStr}` : `${qty}`;
  }

  get activeFilterCount(): number {
    let n = 0;
    if (this.selectedCategoryId)   n++;
    if (this.selectedPriceIndex    !== null) n++;
    if (this.selectedQuantityIndex !== null) n++;
    return n;
  }

  get selectedCategoryName(): string {
    return this.categories.find(c => c.uniqueId === this.selectedCategoryId)?.name || this.selectedCategoryId;
  }

  get startRecord(): number { return this.pageNumber * this.pageSize + 1; }
  get endRecord(): number   { return Math.min((this.pageNumber + 1) * this.pageSize, this.totalRecords); }

  @HostListener('document:click', ['$event'])
  onDocClick(e: Event): void {
    const t = e.target as HTMLElement;
    if (this.sidebarOpen && !t.closest('.sf-sidebar') && !t.closest('.sf-filter-toggle')) {
      this.sidebarOpen = false;
    }
  }
}
