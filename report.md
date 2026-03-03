Admin Panel Dashboard
Purpose
The AUREA Admin Panel serves as a centralized management interface for platform administrators to monitor system activity, manage user data, and oversee all core entities within the AUREA pricing platform. It provides real-time visibility into platform metrics and full control over database records through an intuitive web-based dashboard.

Technology
The admin panel is built using React Admin (v5), an open-source framework for building administration interfaces, integrated with Supabase as the backend-as-a-service provider. The data layer communicates directly with Supabase's PostgreSQL database through the ra-supabase data provider, while authentication leverages Supabase Auth with an additional role-based access control layer. The UI follows a custom theme inspired by Supabase's design system, utilizing Material UI components and Recharts for data visualization.

Authentication and Access Control
Access to the admin panel is restricted through a two-layer authentication system. First, users must authenticate through Supabase Auth using email and password credentials. Upon successful authentication, the system performs a secondary authorization check by querying the role column in the public.users table. Only users with the admin role are granted access; all other users receive an "Access denied" error and are immediately signed out. This role verification occurs not only at login but also on every subsequent page navigation, ensuring that revoked permissions take effect in real time.

Resource Management
The admin panel provides full CRUD (Create, Read, Update, Delete) operations for all 12 database entities: Users, User Profiles, Portfolios, Categories, User Categories, Projects, Project Deliverables, Base Pricing, Pricing Profiles, Market Benchmarks, Invoices, and Onboarding Sessions. Each resource includes a paginated list view with sortable columns, a detail view for individual records, and form-based interfaces for creating and editing entries. Key resources feature search and dropdown filters, bulk export and delete actions, and reference fields that link related records across tables — for example, projects display the associated user's email, and invoices link to their corresponding project names.

