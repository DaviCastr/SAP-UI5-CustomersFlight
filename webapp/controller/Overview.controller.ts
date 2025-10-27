import Controller from "sap/ui/core/mvc/Controller";
import JSONModel from "sap/ui/model/json/JSONModel";
import Filter from "sap/ui/model/Filter";
import FilterOperator from "sap/ui/model/FilterOperator";
import MessageToast from "sap/m/MessageToast";
import ResourceModel from "sap/ui/model/resource/ResourceModel";
import ResourceBundle from "sap/base/i18n/ResourceBundle";
import Table from "sap/m/Table";
import { SearchField$SearchEvent } from "sap/m/SearchField";
import { ListBase$SelectionChangeEvent } from "sap/m/ListBase";
import Context from "sap/ui/model/Context";
import ListBinding from "sap/ui/model/ListBinding";
import UIComponent from "sap/ui/core/UIComponent";
import Event from "sap/ui/base/Event";
import ColumnListItem from "sap/m/ColumnListItem";
import Formatter from 'apps/dflc/customersflight/model/formatter';

/**
 * @namespace apps.dflc.customersflight.controller
 */
export default class Overview extends Controller {

    public formatter: Formatter = Formatter;

    /*eslint-disable @typescript-eslint/no-empty-function*/
    public onInit(): void {

        const oModel = new JSONModel();
        this.getView()?.setModel(oModel, "customer");

        (this.getOwnerComponent() as UIComponent)?.getRouter()
            .getRoute("RouteOverview")!
            .attachPatternMatched(this._OverviewMatched, this);

    }

    public onSave() {

        const oModel = this.getView()?.getModel("customer") as JSONModel;
        const oModelData = oModel?.getData();

        const oResourceBundle = (this.getView()?.getModel("i18n") as ResourceModel).getResourceBundle() as ResourceBundle;

        if (oModelData.Discount === undefined) { oModelData.Discount = 0; }

        (this.byId("customerTable")?.getBinding("items") as any)?.create({
            "Form": oModelData.Form,
            "CustomerName": oModelData.CustomerName,
            "Discount": oModelData.Discount + "", //Values for property 'Discount' must be quoted in the payload
            "Street": oModelData.Street,
            "PostCode": oModelData.PostCode,
            "City": oModelData.City,
            "Country": oModelData.Country,
            "Email": oModelData.Email,
            "Telephone": oModelData.Telephone
        }).created().then(function () {
            MessageToast.show(oResourceBundle.getText("customerCreatedMessage") as string);
        });

    }

    // public onCloseDialog() {
    //     // note: You don't need to chain to the pDialog promise, since this event handler
    //     // is only called from within the loaded dialog itself.
    //     (this.byId("dialog") as Dialog)?.close();
    // }

    public onCustomerChange(oEvent: ListBase$SelectionChangeEvent) {

        const oBindingContext = oEvent.getParameter("listItem")?.getBindingContext() as Context;
        this.byId("bookingTable")?.setBindingContext(oBindingContext);

    }

    public onFilterCustomers(oEvent: SearchField$SearchEvent) {

        // build filter array
        const aFilter = [];
        const sQuery = oEvent.getParameter("query");
        if (sQuery && sQuery.length > 0) {
            aFilter.push(new Filter("CustomerName", FilterOperator.Contains, sQuery));
        }

        // filter binding
        const oTable = this.byId("customerTable") as Table;
        const oBinding = oTable.getBinding("items") as ListBinding;
        oBinding.filter(aFilter);

    }

    public onNavToDetails(oEvent: Event) {

        const oItem = oEvent.getSource() as ColumnListItem;
        const oRouter = (this.getOwnerComponent() as UIComponent)?.getRouter();

        oRouter.navTo("RouteCustomerDetail", {
            customerId: oItem.getBindingContext()?.getProperty("CustomerGuid")
        });

    }

    private _OverviewMatched() {
        //Set the layout property of the FCL control to 'OneColumn'
        const oComponent = this.getOwnerComponent();
        const oModel = oComponent?.getModel("appView") as JSONModel;

        oModel.setProperty("/layout", "OneColumn");

    }

}