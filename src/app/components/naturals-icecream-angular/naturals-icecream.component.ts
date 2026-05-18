import { CommonModule } from '@angular/common';
import { Component, HostListener, OnDestroy, OnInit, ViewEncapsulation, computed, effect, signal } from '@angular/core';
import { NaturalsAboutPageComponent } from './components/naturals-about-page.component';
import { NaturalsCartSidebarComponent } from './components/naturals-cart-sidebar.component';
import { NaturalsContactPageComponent } from './components/naturals-contact-page.component';
import { NaturalsFooterComponent } from './components/naturals-footer.component';
import { NaturalsGalleryPageComponent } from './components/naturals-gallery-page.component';
import { NaturalsHomePageComponent } from './components/naturals-home-page.component';
import { NaturalsMenuPageComponent } from './components/naturals-menu-page.component';
import { NaturalsMobileNavComponent } from './components/naturals-mobile-nav.component';
import { NaturalsNavbarComponent } from './components/naturals-navbar.component';
import { NaturalsReviewsPageComponent } from './components/naturals-reviews-page.component';
import { NaturalsSearchOverlayComponent } from './components/naturals-search-overlay.component';
import { CartItem, GalleryItem, MenuItem, NaturalsPage, ReviewItem, SeasonalItem } from './naturals-icecream.models';

@Component({
  selector: 'app-naturals-icecream',
  standalone: true,
  imports: [
    CommonModule,
    NaturalsNavbarComponent,
    NaturalsSearchOverlayComponent,
    NaturalsCartSidebarComponent,
    NaturalsHomePageComponent,
    NaturalsAboutPageComponent,
    NaturalsMenuPageComponent,
    NaturalsGalleryPageComponent,
    NaturalsReviewsPageComponent,
    NaturalsContactPageComponent,
    NaturalsMobileNavComponent,
    NaturalsFooterComponent
  ],
  templateUrl: './naturals-icecream.component.html',
  styleUrls: ['./naturals-icecream.component.css'],
  encapsulation: ViewEncapsulation.None
})
export class NaturalsIcecreamComponent implements OnInit, OnDestroy {
  currentPage = signal<NaturalsPage>('home');
  selectedCategory = signal('all');
  searchQuery = signal('');
  isSearchOpen = signal(false);
  isCartOpen = signal(false);
  scrolled = signal(false);

  cart = signal<CartItem[]>([]);
  favs = signal<Set<number>>(new Set());

  toastMessage = signal('');
  isToastShow = signal(false);
  private toastTimer: ReturnType<typeof setTimeout> | undefined;

  totalReviewsCount = signal(0);
  fiveStarReviewsCount = signal(0);
  outletsCount = signal(0);
  yearsCount = signal(0);

  readonly menuData: MenuItem[] = [
    { id: 1, emoji: '🥭', name: 'Mango Ice Cream', cat: 'fruit', price: '₹80', desc: 'Alphonso mangoes churned into pure creamy bliss', badge: 'Bestseller', bg: 'rgba(255,179,71,0.1)' },
    { id: 2, emoji: '🌿', name: 'Sitaphal', cat: 'seasonal', price: '₹90', desc: 'Custard apple with real seeds & velvety cream', badge: 'Seasonal', bg: 'rgba(141,184,122,0.1)' },
    { id: 3, emoji: '🥥', name: 'Tender Coconut', cat: 'fruit', price: '₹85', desc: 'Fresh coconut water, pulp & cream — utterly refreshing', bg: 'rgba(220,240,220,0.06)' },
    { id: 4, emoji: '☕', name: 'Coffee Walnut', cat: 'fruit', price: '₹95', desc: 'Bold arabica espresso with crunchy walnut pieces', badge: 'Premium', bg: 'rgba(92,51,23,0.2)' },
    { id: 5, emoji: '🍓', name: 'Strawberry Sundae', cat: 'sundae', price: '₹110', desc: 'Garden strawberries, hot fudge, whipped cream & cherry', bg: 'rgba(192,57,43,0.1)' },
    { id: 6, emoji: '🫐', name: 'Chiku & Black Jamun', cat: 'fruit', price: '₹90', desc: 'Earthy sapodilla meets tangy seasonal black plum', badge: 'Exotic', bg: 'rgba(100,0,100,0.1)' },
    { id: 7, emoji: '🌰', name: 'Roasted Almond', cat: 'fruit', price: '₹95', desc: 'House-roasted almonds in a rich malai cream base', bg: 'rgba(139,90,43,0.12)' },
    { id: 8, emoji: '🍈', name: 'Anjir Ice Cream', cat: 'fruit', price: '₹95', desc: 'Sun-dried fig (anjir) blended into silky ice cream', badge: 'Dry Fruit', bg: 'rgba(180,100,50,0.1)' },
    { id: 9, emoji: '🍊', name: 'Orange Pista', cat: 'fruit', price: '₹88', desc: 'Fresh orange zest with crushed pistachio crunch', bg: 'rgba(255,140,0,0.08)' },
    { id: 10, emoji: '🍓', name: 'Strawberry Waffle', cat: 'waffle', price: '₹130', desc: 'Crispy Belgian waffle cone with fresh strawberry ice cream', badge: 'Waffle', bg: 'rgba(192,57,43,0.08)' },
    { id: 11, emoji: '🧇', name: 'Mango Waffle Cone', cat: 'waffle', price: '₹130', desc: 'Golden crispy cone loaded with Alphonso mango scoops', bg: 'rgba(255,179,71,0.08)' },
    { id: 12, emoji: '🥤', name: 'Mango Shake', cat: 'shake', price: '₹120', desc: 'Thick, creamy Alphonso mango milkshake — no water', badge: 'Thick', bg: 'rgba(255,179,71,0.08)' },
    { id: 13, emoji: '🥤', name: 'Chocolate Shake', cat: 'shake', price: '₹115', desc: 'Premium cocoa with vanilla ice cream blended thick', bg: 'rgba(92,51,23,0.15)' },
    { id: 14, emoji: '🎂', name: 'Birthday Mango Cake', cat: 'cake', price: '₹850', desc: 'Layered mango ice cream cake – serves 6-8 people', badge: 'Order 24hr', bg: 'rgba(255,179,71,0.06)' },
    { id: 15, emoji: '🎂', name: 'Strawberry Dream Cake', cat: 'cake', price: '₹950', desc: 'Strawberry ice cream layered with sponge & cream', badge: 'Order 24hr', bg: 'rgba(192,57,43,0.06)' },
    { id: 16, emoji: '🍇', name: 'Black Grapes', cat: 'seasonal', price: '₹100', desc: 'Seasonal grapes pressed into intense frozen cream', badge: 'Limited', bg: 'rgba(80,0,80,0.12)' },
    { id: 17, emoji: '🍑', name: 'Peach Bliss', cat: 'seasonal', price: '₹115', desc: 'Juicy summer peaches in a light, floral cream base', badge: 'Summer', bg: 'rgba(255,160,80,0.08)' },
    { id: 18, emoji: '🌹', name: 'Rose Petal Sundae', cat: 'sundae', price: '₹125', desc: 'Rose-scented ice cream topped with gulkand & petals', bg: 'rgba(200,50,100,0.08)' }
  ];

  readonly reviewsData: ReviewItem[] = [
    { name: 'Priya Sharma', loc: 'Vijay Nagar, Indore', stars: 5, text: '"The Sitaphal is absolutely divine. You can taste the real fruit in every bite. No artificial anything. I come here every single week!"', color: 'linear-gradient(135deg,#FF8C00,#FF4500)', initial: 'P' },
    { name: 'Rahul Joshi', loc: 'Scheme 54, Indore', stars: 5, text: '"Been coming for 15 years. The Tender Coconut ice cream is my religion. Nobody — and I mean nobody — does it better."', color: 'linear-gradient(135deg,#56AB2F,#A8E063)', initial: 'R' },
    { name: 'Ananya Verma', loc: 'Bhopal, MP', stars: 5, text: '"Drove from Bhopal just for Chiku & Black Jamun. Worth every kilometre. The freshness is absolutely unreal. Pure joy in a cup!"', color: 'linear-gradient(135deg,#C0392B,#922B21)', initial: 'A' },
    { name: 'Kavya Mehta', loc: 'MG Road, Indore', stars: 5, text: '"The Coffee Walnut is dangerously addictive. The walnuts are perfectly toasted and the coffee is bold without being bitter."', color: 'linear-gradient(135deg,#5C3317,#8B5A2B)', initial: 'K' },
    { name: 'Saurabh Patel', loc: 'Palasia, Indore', stars: 4, text: '"Amazing quality and taste. The Mango ice cream during peak season is something else entirely. Best in Indore, hands down."', color: 'linear-gradient(135deg,#2980B9,#6DD5FA)', initial: 'S' },
    { name: 'Meera Gupta', loc: 'Rau, Indore', stars: 5, text: '"Ordered the Birthday Mango Cake and my whole family was blown away. The layers were perfect. So much natural mango flavour. Will order again!"', color: 'linear-gradient(135deg,#F093FB,#F5576C)', initial: 'M' },
    { name: 'Dhruv Agarwal', loc: 'Vijay Nagar, Indore', stars: 5, text: '"The Anjir and Roasted Almond — both exceptional. You can tell they use premium dry fruits. Worth every rupee and more."', color: 'linear-gradient(135deg,#FFD700,#FFA500)', initial: 'D' },
    { name: 'Nandini Singh', loc: 'Indore', stars: 5, text: '"Tried the Orange Pista on a whim. Life. Changed. The balance of citrus and pistachio is just genius. Now it is my regular order."', color: 'linear-gradient(135deg,#11998E,#38EF7D)', initial: 'N' },
    { name: 'Arjun Kumar', loc: 'AB Road, Indore', stars: 4, text: '"Consistently excellent over many years. The staff are warm, the ice cream is flawless. This is what a local institution should feel like."', color: 'linear-gradient(135deg,#7F7FD5,#86A8E7)', initial: 'A' }
  ];

  readonly galleryData: GalleryItem[] = [
    { emoji: '🍨', label: 'Double scoop mango & sitaphal', h: 200 },
    { emoji: '🥭', label: 'Fresh Alphonso mango being blended', h: 280 },
    { emoji: '🍓', label: 'Strawberry sundae special', h: 180 },
    { emoji: '☕', label: 'Coffee walnut ice cream close-up', h: 260 },
    { emoji: '🥥', label: 'Tender coconut preparation', h: 200 },
    { emoji: '🧇', label: 'Crispy waffle cone freshly made', h: 300 },
    { emoji: '🎂', label: 'Birthday ice cream cake', h: 220 },
    { emoji: '🌿', label: 'Sitaphal custard apple season', h: 180 },
    { emoji: '🫐', label: 'Chiku & Black Jamun — exotic duo', h: 250 },
    { emoji: '🍈', label: 'Anjir fig ice cream beauty shot', h: 200 },
    { emoji: '🍊', label: 'Orange pista — bold & fresh', h: 170 },
    { emoji: '💫', label: 'Happy customer moment', h: 280 },
    { emoji: '🏆', label: 'Award-winning natural flavours', h: 190 },
    { emoji: '🌹', label: 'Rose petal sundae creation', h: 240 },
    { emoji: '🥤', label: 'Thick mango shake perfection', h: 210 }
  ];

  readonly seasonalItems: SeasonalItem[] = [
    { emoji: '🥭', name: 'Alphonso Mango Special', price: '₹120', tag: 'Summer Special', gradient: 'linear-gradient(135deg,#FF8C00,#FF4500)' },
    { emoji: '🌿', name: 'Sitaphal Delight', price: '₹130', tag: 'Winter Harvest', gradient: 'linear-gradient(135deg,#56AB2F,#A8E063)' },
    { emoji: '🍇', name: 'Black Grapes', price: '₹100', tag: 'Monsoon Pick', gradient: 'linear-gradient(135deg,#4A0E8F,#7B2D8B)' },
    { emoji: '🍑', name: 'Peach Bliss', price: '₹115', tag: 'Limited Edition', gradient: 'linear-gradient(135deg,#FF6B35,#F7931E)' }
  ];

  filteredMenuItems = computed(() => {
    const cat = this.selectedCategory();
    return cat === 'all' ? this.menuData : this.menuData.filter((item) => item.cat === cat);
  });

  searchResults = computed(() => {
    const query = this.searchQuery().toLowerCase().trim();
    if (!query) {
      return this.menuData;
    }

    return this.menuData.filter((item) =>
      item.name.toLowerCase().includes(query) || item.desc.toLowerCase().includes(query)
    );
  });

  cartTotal = computed(() =>
    this.cart().reduce((sum, item) => {
      const numericPrice = parseInt(item.price.replace(/[^\d]/g, ''), 10) || 0;
      return sum + numericPrice * item.qty;
    }, 0)
  );

  cartCount = computed(() => this.cart().reduce((sum, item) => sum + item.qty, 0));

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.scrolled.set(window.scrollY > 50);
  }

  constructor() {
    effect(() => {
      if (this.currentPage() === 'reviews') {
        setTimeout(() => this.animateCounters(), 300);
      }
    }, { allowSignalWrites: true });
  }

  ngOnInit(): void {
    this.initIntersectionObserver();
  }

  ngOnDestroy(): void {
    if (this.toastTimer) {
      clearTimeout(this.toastTimer);
    }
  }

  showPage(page: NaturalsPage): void {
    this.currentPage.set(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (page === 'menu') {
      this.selectedCategory.set('all');
    }
    this.initIntersectionObserver();
  }

  getCategoryLabel(cat: string): string {
    const mapping: Record<string, string> = {
      fruit: '🍓 Fruit Ice Cream',
      seasonal: '🌿 Seasonal Special',
      sundae: '🍨 Sundae',
      waffle: '🧇 Waffle Cone',
      shake: '🥤 Shake',
      cake: '🎂 Ice Cream Cake'
    };

    return mapping[cat] || cat;
  }

  filterMenu(cat: string): void {
    this.selectedCategory.set(cat);
    this.initIntersectionObserver();
  }

  toggleFav(id: number, event: Event): void {
    event.stopPropagation();
    const currentFavs = new Set(this.favs());

    if (currentFavs.has(id)) {
      currentFavs.delete(id);
      this.showToast('Removed from wishlist');
    } else {
      currentFavs.add(id);
      this.showToast('❤️ Added to wishlist!');
    }

    this.favs.set(currentFavs);
  }

  addToCart(emoji: string, name: string, price: string, event?: Event): void {
    event?.stopPropagation();

    const currentCart = [...this.cart()];
    const existingItem = currentCart.find((item) => item.name === name);

    if (existingItem) {
      existingItem.qty += 1;
    } else {
      currentCart.push({ emoji, name, price, qty: 1 });
    }

    this.cart.set(currentCart);
    this.showToast(`${emoji} ${name} added to cart!`);
  }

  changeQty(idx: number, delta: number): void {
    const currentCart = [...this.cart()];
    currentCart[idx].qty += delta;

    if (currentCart[idx].qty <= 0) {
      currentCart.splice(idx, 1);
    }

    this.cart.set(currentCart);
  }

  toggleCart(): void {
    this.isCartOpen.update((value) => !value);
  }

  openSearch(): void {
    this.isSearchOpen.set(true);
    this.searchQuery.set('');
    setTimeout(() => {
      document.getElementById('searchInput')?.focus();
    }, 200);
  }

  closeSearch(): void {
    this.isSearchOpen.set(false);
    this.searchQuery.set('');
  }

  closeSearchOnBg(event: MouseEvent): void {
    if ((event.target as HTMLElement).id === 'searchOverlay') {
      this.closeSearch();
    }
  }

  searchSelect(cat: string): void {
    this.closeSearch();
    this.showPage('menu');
    this.selectedCategory.set(cat);
  }

  showToast(message: string): void {
    this.toastMessage.set(message);
    this.isToastShow.set(true);

    if (this.toastTimer) {
      clearTimeout(this.toastTimer);
    }

    this.toastTimer = setTimeout(() => {
      this.isToastShow.set(false);
    }, 2800);
  }

  private animateCounters(): void {
    this.animateValue(952, (value) => this.totalReviewsCount.set(value));
    this.animateValue(687, (value) => this.fiveStarReviewsCount.set(value));
    this.animateValue(135, (value) => this.outletsCount.set(value));
    this.animateValue(40, (value) => this.yearsCount.set(value));
  }

  private animateValue(target: number, updateFn: (value: number) => void): void {
    let current = 0;
    const step = Math.ceil(target / 40);
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      updateFn(current);
      if (current >= target) {
        clearInterval(timer);
      }
    }, 30);
  }

  private initIntersectionObserver(): void {
    setTimeout(() => {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      }, { threshold: 0.05 });

      document.querySelectorAll('.reveal:not(.visible)').forEach((element) => observer.observe(element));
    }, 150);
  }
}
