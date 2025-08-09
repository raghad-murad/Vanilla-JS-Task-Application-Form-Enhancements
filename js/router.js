// Wait for the DOM to be fully loaded before initializing the router
document.addEventListener('DOMContentLoaded', () => {

    /*
        Creates a client-side router for single-page application (SPA) navigation, where:
            - Takes an array of route configurations containing path, title, and template (routers).
            - Return an router object with navigation and rendering methods (router).
    */
    function createRouter(routes) {
        const router = {
            routes,

            /*
                Initializes the router by setting up event listeners and loading the initial page.
            */
            async init() {
                // Handle browser back/forward
                window.addEventListener('popstate', router.handleRouting);
                // Handle link clicks with data-link
                document.addEventListener('click', router.handleLinks);
                // Load the correct page on startup
                router.loadInitialPage();
            },

            /*
              Handles clicks on navigation links, prevents default anchor behavior and triggers navigation if the link has [data-link].
            */
            handleLinks(e) {
                // Find the clicked element, or any element above it in the tree, if it has the data-link attribute, and return the first element that matches this condition.
                const link = e.target.closest('[data-link]');
                if (link) {
                    // Prevent default anchor navigation
                    e.preventDefault();
                    // Get the target path and get the target path
                    router.navigateTo(link.getAttribute('href'));
                }
            },

            /*
                Handles route changes (on page load, popstate, or navigation), finds the matching route and loads the corresponding page.
            */
            async handleRouting() {
                // Get the current URL path
                const path = window.location.hash.slice(1) || '/contact';
                // Find the matching route
                const route = router.findRoute(path);
                // Load and render the page
                await router.loadPage(route);
                // Update active state of navigation links
                router.updateActiveLink();
            },

            /*
                Finds the route object that matches the current path, and falls back to the 404 route if no match is found.
            */
            findRoute(path) {
                const cleanPath = path.replace(/\/$/, '');
                return routes.find(r => r.path === path) || routes.find(r => r.path === '/404');
            },

            /*
                Loads the HTML content of a given route's template via fetch.
                Inserts the content into the #app container and updates the page title.
            */
            async loadPage(route) {
                try {
                    // Show loading indicator
                    router.showLoader();

                    const response = await fetch(route.template);
                    if (!response.ok) throw new Error();

                    const html = await response.text();
                    // Render template
                    document.getElementById('app').innerHTML = html;
                    // Update page title
                    document.title = route.title;

                    // Initialize page-specific logic if available
                    if (route.path === '/contact' && window.initContactPage) {
                        window.initContactPage();
                    } else if (route.path === '/product' && window.initPage) {
                        window.initPage();
                    }
                } catch (err) {
                    console.error('Failed to load page', err);
                    // Fallback to 404 page
                    router.loadErrorPage();
                } finally {
                    // Hide loading indicator
                    router.hideLoader();
                }
            },

            // Navigates to a new path by updating the browser history and triggering routing.
            navigateTo(path) {
                // Update URL without reloading
                window.location.hash = path;
                // Trigger route handling
                router.handleRouting();
            },

            /*
                Updates the active state of navigation links based on the current path.
                Adds 'active' class to the matching link.
            */
            updateActiveLink() {
                const currentPath = window.location.hash.slice(1) || '/contact';
                // Compare href with current path (account for relative paths)
                document.querySelectorAll('[data-link]').forEach(link => {
                    const linkPath = link.getAttribute('href').replace('#', '');
                    const isActive = linkPath === currentPath;

                    link.classList.toggle('active', isActive);

                    // Update the parent item in the sidebar if it exists
                    const parentLi = link.closest('li');
                    if (parentLi) {
                        parentLi.classList.toggle('active', isActive);
                    }
                });
            },

            showLoader() {
                const loader = document.querySelector('.loader-wrapper');
                if (loader) loader.style.display = 'flex';
            },

            hideLoader() {
                const loader = document.querySelector('.loader-wrapper');
                if (loader) loader.style.display = 'none';
            },

            // Loads the 404 error page when a page fails to load or route is not found.
            loadErrorPage() {
                const errorRoute = routes.find(r => r.path === '/404');
                if (errorRoute && window.location.pathname !== '/404') {
                    router.loadPage(errorRoute);
                }
            },

            /*
                Determines the initial page to load when the app starts.
                Redirects root path (/) or (/index.html) to /contact, otherwise handles the current path.
            */
            loadInitialPage() {
                const path = window.location.pathname;
                if (path === '/' || path === '/index.html' || path === '') {
                    this.navigateTo('/contact'); // Default landing page
                } else {
                    router.handleRouting();
                }
            }
        };

        return router;
    }

    // Define the application routes - Each route has a path, page title, and HTML template file
    const routes = [
        { path: '/company', title: 'IT Consultation Company', template: './partials/company.html' },
        { path: '/services', title: 'IT Consultation Services', template: './partials/services.html' },
        { path: '/fintech', title: 'IT Consultation FinTech', template: './partials/fintech.html' },
        { path: '/product', title: 'IT Consultation Product', template: './partials/product.html' },
        { path: '/portfolio', title: 'IT Consultation Portfolio', template: './partials/portfolio.html' },
        { path: '/contact', title: 'IT Consultation Contact-Us', template: './partials/contact.html' },
        { path: '/404', title: 'IT Consultation Not Found', template: './partials/404.html' }
    ];

    // Initialize the router with the defined routes
    const router = createRouter(routes);
    // Start the router
    router.init();

});
