import MessageBox from "sap/m/MessageBox";
import Controller from "sap/ui/core/mvc/Controller";
import Target from "sap/ui/core/routing/Target";
import UIComponent from "sap/ui/core/UIComponent";
import JSONModel from "sap/ui/model/json/JSONModel";

/**
 * @namespace apps.dflc.customersflight.controller
 */
export default class NotFound extends Controller {

    /*eslint-disable @typescript-eslint/no-empty-function*/
    public onInit() {
        const oRouter = (this.getOwnerComponent() as UIComponent)?.getRouter();
        if (oRouter) {
            (oRouter.getTarget("TargetNotFound") as Target).attachDisplay(this.onNotFoundDisplayed, this);
           // (oRouter.getTarget("TargetNotFoundOne") as Target).attachDisplay(this.onNotFoundOneDisplayed, this);
        }
    }

    public onNavToOverview() {
        var oRouter = (this.getOwnerComponent() as UIComponent)?.getRouter();
        oRouter.navTo("RouteOverview", {});
    }


    private onNotFoundDisplayed() {
        const oComponent = this.getOwnerComponent() as UIComponent;

        (oComponent.getModel("appView") as JSONModel)?.setProperty(
            "/layout",
            "OneColumn"
        );
    }

}