import { Admin, Resource } from 'react-admin';
import { dataProvider } from './dataProvider';
import { authProvider } from './authProvider';
import { Dashboard } from './Dashboard';
import { supabaseTheme, supabaseDarkTheme } from './theme';
import { LoginPage } from 'ra-supabase';
import { UserList, UserShow, UserEdit, UserCreate } from './resources/users';
import { UserProfileList, UserProfileShow, UserProfileCreate, UserProfileEdit } from './resources/user_profile';
import { PortfolioList, PortfolioShow, PortfolioCreate, PortfolioEdit } from './resources/portfolio';
import { ProjectList, ProjectShow, ProjectCreate, ProjectEdit } from './resources/projects';
import { ProjectDeliverableList, ProjectDeliverableShow, ProjectDeliverableCreate, ProjectDeliverableEdit } from './resources/project_deliverable';
import { BasePriceList, BasePriceShow, BasePriceCreate, BasePriceEdit } from './resources/base_price';
import { PricingProfileList, PricingProfileShow, PricingProfileCreate, PricingProfileEdit } from './resources/pricing_profiles';
import { BenchmarkList, BenchmarkShow, BenchmarkCreate, BenchmarkEdit } from './resources/benchmarks';
import { CategoryList, CategoryShow, CategoryCreate, CategoryEdit } from './resources/categories';
import { UserCategoryList, UserCategoryShow, UserCategoryCreate, UserCategoryEdit } from './resources/user_category';
import { InvoiceList, InvoiceShow, InvoiceCreate, InvoiceEdit } from './resources/invoice';
import { OnboardingSessionList, OnboardingSessionShow, OnboardingSessionCreate, OnboardingSessionEdit } from './resources/onboarding_sessions';

export const App = () => (
  <Admin
    dataProvider={dataProvider}
    authProvider={authProvider}
    dashboard={Dashboard}
    theme={supabaseTheme}
    darkTheme={supabaseDarkTheme}
    loginPage={LoginPage}
    requireAuth
  >
    <Resource name="users" list={UserList} show={UserShow} create={UserCreate} edit={UserEdit} recordRepresentation="email" />
    <Resource name="user_profile" list={UserProfileList} show={UserProfileShow} create={UserProfileCreate} edit={UserProfileEdit} options={{ label: 'Profiles' }} />
    <Resource name="portfolio" list={PortfolioList} show={PortfolioShow} create={PortfolioCreate} edit={PortfolioEdit} options={{ label: 'Portfolios' }} />
    <Resource name="category" list={CategoryList} show={CategoryShow} create={CategoryCreate} edit={CategoryEdit} options={{ label: 'Categories' }} />
    <Resource name="user_category" list={UserCategoryList} show={UserCategoryShow} create={UserCategoryCreate} edit={UserCategoryEdit} options={{ label: 'User Categories' }} />
    <Resource name="project_price" list={ProjectList} show={ProjectShow} create={ProjectCreate} edit={ProjectEdit} options={{ label: 'Projects' }} />
    <Resource name="project_deliverable" list={ProjectDeliverableList} show={ProjectDeliverableShow} create={ProjectDeliverableCreate} edit={ProjectDeliverableEdit} options={{ label: 'Deliverables' }} />
    <Resource name="base_price" list={BasePriceList} show={BasePriceShow} create={BasePriceCreate} edit={BasePriceEdit} options={{ label: 'Base Pricing' }} />
    <Resource name="pricing_profiles" list={PricingProfileList} show={PricingProfileShow} create={PricingProfileCreate} edit={PricingProfileEdit} options={{ label: 'Pricing Profiles' }} />
    <Resource name="market_benchmarks" list={BenchmarkList} show={BenchmarkShow} create={BenchmarkCreate} edit={BenchmarkEdit} options={{ label: 'Market Benchmarks' }} />
    <Resource name="invoice" list={InvoiceList} show={InvoiceShow} create={InvoiceCreate} edit={InvoiceEdit} options={{ label: 'Invoices' }} />
    <Resource name="onboarding_sessions" list={OnboardingSessionList} show={OnboardingSessionShow} create={OnboardingSessionCreate} edit={OnboardingSessionEdit} options={{ label: 'Onboarding' }} />
  </Admin>
);

export default App;

