import FlexibleColumnLayout from "sap/f/FlexibleColumnLayout";
import Controller from "sap/ui/core/mvc/Controller";
import History from "sap/ui/core/routing/History";
import { Route$PatternMatchedEvent } from "sap/ui/core/routing/Route";
import UIComponent from "sap/ui/core/UIComponent";
import JSONModel from "sap/ui/model/json/JSONModel";
import Context from "sap/ui/model/odata/v4/Context";
import ODataModel from "sap/ui/model/odata/v4/ODataModel";

type CustomerDetailsParameters = {
    customerId: string;
}

/**
 * @namespace apps.dflc.customersflight.controller
 */
export default class Detail extends Controller {

    /*eslint-disable @typescript-eslint/no-empty-function*/
    public onInit(): void {

        const oRouter = (this.getOwnerComponent() as UIComponent)?.getRouter();
        if (oRouter) {
            oRouter.getRoute("RouteCustomerDetail")?.attachPatternMatched(this._onObjectMatched, this);
        }

    }

    public onNavBack() {

        const oHistory = History.getInstance();
        const sPreviousHash = oHistory.getPreviousHash();

        if (sPreviousHash !== undefined) {
            window.history.go(-1);
        } else {
            const oRouter = (this.getOwnerComponent() as UIComponent)?.getRouter();
            oRouter.navTo("RouteOverview", {}, true);
        }
    }

    private _onObjectMatched(oEvent: Route$PatternMatchedEvent) {

        const oComponent = this.getOwnerComponent() as UIComponent;
        const oModel = oComponent.getModel() as ODataModel;
        const oCustomerID = (oEvent.getParameter("arguments") as CustomerDetailsParameters)?.customerId;

        (oComponent.getModel("appView") as JSONModel)?.setProperty(
            "/layout",
            "TwoColumnsMidExpanded"
        );

        if (!oModel) {
            console.error("Model Not Found");
            return;
        }


        this.bindView(`/UX_Customer(${oCustomerID})`);

    }

    private bindView(objectPath: string) {
        // Set busy indicator during view binding
        const viewModel = this.getOwnerComponent()?.getModel("appView") as JSONModel;

        // If the view was not bound yet its not busy, only if the binding requests data it is set to busy again
        viewModel?.setProperty("/busy", false);

        this.getView()!.bindElement({
            path: objectPath,
            events: {
                change: this.onBindingChange.bind(this),
                dataRequested: function () {
                    viewModel.setProperty("/busy", true);
                },
                dataReceived: function () {
                    viewModel.setProperty("/busy", false);
                },
            },
        });
    }

    private onBindingChange(Event: any) {

        const view = this.getView()!;
        const elementBinding = view.getElementBinding();

        if (!elementBinding) { return }

        const oBoundContext = elementBinding.getBoundContext() as Context;

        if (!oBoundContext) {
            return
        }

        oBoundContext.requestObject().then((oData) => {
            if (!oBoundContext.getObject()) {
                (this.getOwnerComponent() as UIComponent)?.getRouter().getTargets()!.display("TargetNotFound");

            }

        }).catch((err) => {

           (this.getOwnerComponent() as UIComponent)?.getRouter().getTargets()!.display("TargetNotFound");
            return;

        });

    }

}