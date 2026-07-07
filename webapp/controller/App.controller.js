sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/ui/model/json/JSONModel"
], function (Controller, MessageToast, JSONModel) {
    "use strict";

    return Controller.extend("com.app.zu26g13.app.controller.App", {

        onInit: function () {
            var oLayoutModel = new JSONModel({
                selectedKey: "dashboard"
            });

            this.getView().setModel(oLayoutModel, "layoutModel");

            this.getOwnerComponent()
                .getRouter()
                .attachRouteMatched(this._onRouteMatched, this);
        },

        _onRouteMatched: function (oEvent) {
            var sRouteName = oEvent.getParameter("name");
            var oLayoutModel = this.getView().getModel("layoutModel");

            if (!oLayoutModel) {
                return;
            }

            switch (sRouteName) {
                case "dashboard":
                    oLayoutModel.setProperty("/selectedKey", "dashboard");
                    break;

                case "schedule":
                    oLayoutModel.setProperty("/selectedKey", "schedule");
                    break;

                case "shiftConfig":
                    oLayoutModel.setProperty("/selectedKey", "shiftConfig");
                    break;

                case "holiday":
                    oLayoutModel.setProperty("/selectedKey", "holiday");
                    break;

                case "dispute":
                    oLayoutModel.setProperty("/selectedKey", "dispute");
                    break;

                default:
                    break;
            }
        },

        onCollapseExpandPress: function () {
            var oToolPage = this.byId("toolPage");

            if (!oToolPage) {
                return;
            }

            var bSideExpanded = oToolPage.getSideExpanded();
            oToolPage.setSideExpanded(!bSideExpanded);
        },

        onItemSelect: function (oEvent) {
            var oItem = oEvent.getParameter("item");

            if (!oItem) {
                return;
            }

            var sKey = oItem.getKey();

            if (!sKey) {
                return;
            }

            var oLayoutModel = this.getView().getModel("layoutModel");

            if (oLayoutModel) {
                oLayoutModel.setProperty("/selectedKey", sKey);
            }

            if (sKey === "timesheet" || sKey === "employee") {
                MessageToast.show("Tính năng này đang được phát triển!");
                return;
            }

            var oRouter = this.getOwnerComponent().getRouter();

            switch (sKey) {
                case "dashboard":
                    oRouter.navTo("dashboard");
                    break;

                case "schedule":
                    oRouter.navTo("schedule");
                    break;

                case "shiftConfig":
                    oRouter.navTo("shiftConfig");
                    break;

                case "holiday":
                    oRouter.navTo("holiday");
                    break;

                case "dispute":
                    oRouter.navTo("dispute");
                    break;

                default:
                    MessageToast.show("Chưa cấu hình route cho màn hình này!");
                    break;
            }
        }

    });
});