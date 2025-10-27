import Controller from "sap/ui/core/mvc/Controller";
import UIComponent from "sap/ui/core/UIComponent";
import JSONModel from "sap/ui/model/json/JSONModel";
import ODataModel from "sap/ui/model/odata/v4/ODataModel";

/**
 * @namespace apps.dflc.customersflight.controller
 */
export default class App extends Controller {

    /*eslint-disable @typescript-eslint/no-empty-function*/
    public onInit(): void {

        const originalBusyDelay = this.getView()!.getBusyIndicatorDelay();

        const viewModel = new JSONModel({
            busy : true,
            delay : 0,
            layout : "OneColumn",
            previousLayout : "",
            actionButtonsInfo : {
                midColumn : {
                    fullScreen : false
                }
            }
        });

        this.getOwnerComponent()?.setModel(viewModel, "appView");

        const fnSetAppNotBusy = function() {
            viewModel.setProperty("/busy", false);
            viewModel.setProperty("/delay", originalBusyDelay);
        };

        // since then() has no "reject"-path attach to the MetadataFailed-Event to disable the busy indicator in case of an error
        const mainModel: ODataModel = this.getOwnerComponent()?.getModel() as ODataModel;
        
        fnSetAppNotBusy();
        // apply content density mode to root view
        //this.getView()!.addStyleClass((this.getOwnerComponent() as any)?.getContentDensityClass());

    }
}