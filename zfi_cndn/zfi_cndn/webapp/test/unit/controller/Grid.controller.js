/*global QUnit*/

sap.ui.define([
	"zfi_cndn/controller/Grid.controller"
], function (Controller) {
	"use strict";

	QUnit.module("Grid Controller");

	QUnit.test("I should test the Grid controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
