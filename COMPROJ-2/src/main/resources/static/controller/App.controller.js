sap.ui.define([
    "sap/ui/core/mvc/Controller"
], function(Controller) {
    "use strict";

    return Controller.extend("punit.controller.App", {

        onInit: function () {
            this.oApp = this.byId("idApp");

            // Make sure initial state is main so back goes to main
            history.replaceState({ page: "main" }, "", "#");

            // If user loaded with a hash (bookmark), show that view (no pushState)
            var initialHash = (window.location.hash || "").replace("#", "");
            if (initialHash) {
                this._navigate(initialHash, false);
            }

            // Browser back/forward handling
            window.addEventListener("popstate", function (evt) {
                var state = evt.state;
                var page = (state && state.page) ? state.page : "main";
                this._navigate(page, false);
            }.bind(this));
        },

        /**
         * Generic navigator used by buttons and popstate.
         * @param {string} page - 'main' | 'customer' | 'product' | 'vendor'
         * @param {boolean} push - whether to push history (true when user clicks a button)
         */
        _navigate: function (page, push) {
            if (!this.oApp) { this.oApp = this.byId("idApp"); }
            if (!this.oApp) { return; }

            // MAIN page: the first page already present in the App (index view)
            if (page === "main") {
                var aPages = this.oApp.getPages();
                if (aPages && aPages.length > 0) {
                    this.oApp.to(aPages[0]);
                }
                if (push) { history.pushState({ page: "main" }, "", "#"); }
                return;
            }

            // Create/reuse view instances: view name is capitalized (Customer/Product/Vendor)
            var viewName = page.charAt(0).toUpperCase() + page.slice(1);
            var pageProp = viewName + "Page"; // this.CustomerPage etc.

            if (!this[pageProp]) {
                this[pageProp] = sap.ui.view({
                    viewName: "punit.view." + viewName,
                    type: "XML"
                });
                this.oApp.addPage(this[pageProp]);
            }

            this.oApp.to(this[pageProp]);

            if (push) {
                history.pushState({ page: page }, "", "#" + page);
            }
        },

        // Button handlers — simple one-liners that push history
        onCustomer: function () { this._navigate("customer", true); },
        onProduct:  function () { this._navigate("product", true); },
        onVendor:   function () { this._navigate("vendor", true); }

    });
});