import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  // Public routes
  { path: '', loadComponent: () => import('./features/home/home.component').then(m => m.HomeComponent) },
  { path: 'login', loadComponent: () => import('./features/account/login/login.component').then(m => m.LoginComponent) },
  { path: 'register', loadComponent: () => import('./features/account/register/register.component').then(m => m.RegisterComponent) },
  { path: 'verifyContactNo', loadComponent: () => import('./features/account/verify-contact/verify-contact.component').then(m => m.VerifyContactComponent) },
  { path: 'VerifyEmailAddress', loadComponent: () => import('./features/account/verify-email/verify-email.component').then(m => m.VerifyEmailComponent) },
  { path: 'thankYou', loadComponent: () => import('./features/account/thank-you/thank-you.component').then(m => m.ThankYouComponent) },
  { path: 'ForgotPasswd', loadComponent: () => import('./features/account/forgot-password/forgot-password.component').then(m => m.ForgotPasswordComponent) },
  { path: 'ResetPasswd', loadComponent: () => import('./features/account/reset-password/reset-password.component').then(m => m.ResetPasswordComponent) },

  // Public info pages (no login required)
  { path: 'others/faqs',     loadComponent: () => import('./features/others/faqs/faqs.component').then(m => m.FaqsComponent) },
  { path: 'others/about',    loadComponent: () => import('./features/others/about-us/about-us.component').then(m => m.AboutUsComponent) },
  { path: 'others/contact',  loadComponent: () => import('./features/others/contact-us/contact-us.component').then(m => m.ContactUsComponent) },
  { path: 'others/privacy',  loadComponent: () => import('./features/others/privacy-policy/privacy-policy.component').then(m => m.PrivacyPolicyComponent) },
  { path: 'others/terms',    loadComponent: () => import('./features/others/terms-of-service/terms-of-service.component').then(m => m.TermsOfServiceComponent) },
  { path: 'others/pricing',  loadComponent: () => import('./features/others/pricing/pricing.component').then(m => m.OthersPricingComponent) },
  { path: 'others/hiring',   loadComponent: () => import('./features/others/hiring/hiring.component').then(m => m.HiringComponent) },

  // Search (accessible without auth)
  { path: 'search/list/product/:keywords', loadComponent: () => import('./features/search/product-list/product-list.component').then(m => m.ProductListSearchComponent) },
  { path: 'search/grid/product/:keywords', loadComponent: () => import('./features/search/product-grid/product-grid.component').then(m => m.ProductGridSearchComponent) },
  { path: 'search/list-category/product/:uniqueId', loadComponent: () => import('./features/search/product-list/product-list.component').then(m => m.ProductListSearchComponent) },
  { path: 'search/grid-category/product/:uniqueId', loadComponent: () => import('./features/search/product-grid/product-grid.component').then(m => m.ProductGridSearchComponent) },
  { path: 'search/list/demand/:keywords', loadComponent: () => import('./features/search/demand-list/demand-list.component').then(m => m.DemandListSearchComponent) },
  { path: 'search/grid/demand/:keywords', loadComponent: () => import('./features/search/demand-grid/demand-grid.component').then(m => m.DemandGridSearchComponent) },
  { path: 'search/list-category/demand/:uniqueId', loadComponent: () => import('./features/search/demand-list/demand-list.component').then(m => m.DemandListSearchComponent) },
  { path: 'search/grid-category/demand/:uniqueId', loadComponent: () => import('./features/search/demand-grid/demand-grid.component').then(m => m.DemandGridSearchComponent) },
  { path: 'search/product', loadComponent: () => import('./features/search/product-detail/product-detail.component').then(m => m.SearchProductDetailComponent) },

  // Authenticated routes
  {
    path: '',
    canActivate: [authGuard],
    children: [
      { path: 'home', loadComponent: () => import('./features/profile/dashboard/dashboard.component').then(m => m.DashboardComponent) },
      { path: 'dashboard', loadComponent: () => import('./features/profile/dashboard/dashboard.component').then(m => m.DashboardComponent) },
      { path: 'bidding', loadComponent: () => import('./features/bidding/bid-list/bid-list.component').then(m => m.BidListComponent) },
      { path: 'checkout', loadComponent: () => import('./features/checkout/checkout/checkout.component').then(m => m.CheckoutComponent) },
      { path: 'wishlist', loadComponent: () => import('./features/checkout/wishlist/wishlist.component').then(m => m.WishlistComponent) },

      // Profile
      { path: 'profile/me', loadComponent: () => import('./features/profile/my-profile/my-profile.component').then(m => m.MyProfileComponent) },
      { path: 'profile/company', loadComponent: () => import('./features/profile/company-profile/company-profile.component').then(m => m.CompanyProfileComponent) },
      { path: 'profile/reviews', loadComponent: () => import('./features/profile/reviews/reviews.component').then(m => m.ReviewsComponent) },
      { path: 'profile/bankAccounts', loadComponent: () => import('./features/profile/bank-accounts/bank-accounts.component').then(m => m.BankAccountsComponent) },
      { path: 'profile/creditCards', loadComponent: () => import('./features/profile/credit-cards/credit-cards.component').then(m => m.CreditCardsComponent) },
      { path: 'profile/products', loadComponent: () => import('./features/profile/profile-products/profile-products.component').then(m => m.ProfileProductsComponent) },
      { path: 'profile/demands', loadComponent: () => import('./features/profile/profile-demands/profile-demands.component').then(m => m.ProfileDemandsComponent) },
      { path: 'profile/transports', loadComponent: () => import('./features/profile/transports/transports.component').then(m => m.TransportsComponent) },
      { path: 'profile/drivers', loadComponent: () => import('./features/profile/drivers/drivers.component').then(m => m.DriversComponent) },
      { path: 'profile/history', loadComponent: () => import('./features/profile/history/history.component').then(m => m.HistoryComponent) },
      { path: 'profile/orders', loadComponent: () => import('./features/profile/profile-orders/profile-orders.component').then(m => m.ProfileOrdersComponent) },
      { path: 'profile/bids', loadComponent: () => import('./features/profile/profile-bids/profile-bids.component').then(m => m.ProfileBidsComponent) },
      { path: 'profile/settings', loadComponent: () => import('./features/profile/settings/settings.component').then(m => m.SettingsComponent) },

      // Services
      { path: 'services/companies', loadComponent: () => import('./features/services/companies/companies.component').then(m => m.CompaniesComponent) },
      { path: 'services/brokers', loadComponent: () => import('./features/services/brokers/brokers.component').then(m => m.BrokersComponent) },
      { path: 'services/retailers', loadComponent: () => import('./features/services/retailers/retailers.component').then(m => m.RetailersComponent) },
      { path: 'services/customers', loadComponent: () => import('./features/services/customers/customers.component').then(m => m.CustomersComponent) },
      { path: 'services/farmers', loadComponent: () => import('./features/services/farmers/farmers.component').then(m => m.FarmersComponent) },
      { path: 'services/agents', loadComponent: () => import('./features/services/agents/agents.component').then(m => m.AgentsComponent) },
      { path: 'services/companyAdmins', loadComponent: () => import('./features/services/company-admins/company-admins.component').then(m => m.CompanyAdminsComponent) },
      { path: 'services/employees', loadComponent: () => import('./features/services/employees/employees.component').then(m => m.EmployeesComponent) },
      { path: 'services/superAdmins', loadComponent: () => import('./features/services/super-admins/super-admins.component').then(m => m.SuperAdminsComponent) },
      { path: 'services/products', loadComponent: () => import('./features/products/product-list/product-list.component').then(m => m.ProductListComponent) },
      { path: 'services/orders', loadComponent: () => import('./features/orders/order-list/order-list.component').then(m => m.OrderListComponent) },
      { path: 'services/demands', loadComponent: () => import('./features/demands/demand-list/demand-list.component').then(m => m.DemandListComponent) },
      { path: 'services/pricing', loadComponent: () => import('./features/services/pricing/pricing.component').then(m => m.PricingComponent) },
      { path: 'services/paymentMethods', loadComponent: () => import('./features/services/payment-methods/payment-methods.component').then(m => m.PaymentMethodsComponent) },
      { path: 'services/paymentCards', loadComponent: () => import('./features/services/payment-cards/payment-cards.component').then(m => m.PaymentCardsComponent) },
      { path: 'services/categories', loadComponent: () => import('./features/site-admin/categories/categories.component').then(m => m.CategoriesComponent) },
      { path: 'services/menuitems', loadComponent: () => import('./features/site-admin/menuitems/menuitems.component').then(m => m.MenuitemsComponent) },
      { path: 'services/countries', loadComponent: () => import('./features/site-admin/countries/countries.component').then(m => m.CountriesComponent) },
      { path: 'services/states', loadComponent: () => import('./features/site-admin/states/states.component').then(m => m.StatesComponent) },
      { path: 'services/banks', loadComponent: () => import('./features/site-admin/banks/banks.component').then(m => m.BanksComponent) },
      { path: 'services/departments', loadComponent: () => import('./features/org-admin/departments/departments.component').then(m => m.DepartmentsComponent) },
      { path: 'services/designations', loadComponent: () => import('./features/org-admin/designations/designations.component').then(m => m.DesignationsComponent) },
      { path: 'services/groups', loadComponent: () => import('./features/org-admin/groups/groups.component').then(m => m.GroupsComponent) },
      { path: 'services/roles', loadComponent: () => import('./features/org-admin/roles/roles.component').then(m => m.RolesComponent) },

      // Others (auth-required only)
      { path: 'others/feedback', loadComponent: () => import('./features/others/feedback/feedback.component').then(m => m.FeedbackComponent) },
    ]
  },

  { path: '**', redirectTo: '' }
];
