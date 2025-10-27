/*global QUnit*/
import Controller from "apps/dflc/customersflight/controller/Overview.controller";

QUnit.module("Overview Controller");

QUnit.test("I should test the Overview controller", function (assert: Assert) {
	const oAppController = new Controller("Overview");
	oAppController.onInit();
	assert.ok(oAppController);
});