
sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/ui/model/odata/v2/ODataModel",
    "sap/ui/core/Control",
    "sap/ui/core/BusyIndicator",
    "sap/m/Button",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    "sap/m/PDFViewer",
    "sap/m/MessageToast"
], function (Controller, JSONModel, ODataModel, Control, BusyIndicator, Button, Filter, FilterOperator, PDFViewer, MessageToast) {
    "use strict";
 
    return Controller.extend("zficndn.controller.Grid", {
 
        onInit: function () {
            this.oDataModel = new ODataModel("/sap/opu/odata/sap/ZSDCNDN",  {
                defaultCountMode: "None"
            });
            this.oDataModel.setDefaultBindingMode("OneWay");
            this.getView().setModel(this.oDataModel);
        },
 
        onClickPrint: function () {
            var that = this;
 
            BusyIndicator.show();
            if (!this.selectedDoc) {
                MessageToast.show("Select a Document");
                BusyIndicator.hide();
            } else {
                var formData = new FormData();
                formData.append("cleardoc", this.selectedDoc);
                
 
                $.ajax({
                    url: "/sap/bc/http/sap/ZHTTP_DEVIT_CREDIT", 
                    method: "POST",
                    data: formData,
                    processData: false,
                    contentType: false,
                    success: function (result) {
                        if (result.includes("Documentno")) {
                            MessageToast.show(result);
                            BusyIndicator.hide();
                            return;
                        }
 
                        var decodedPdfContent = atob(result);
                        var byteArray = new Uint8Array(decodedPdfContent.length);
                        for (var i = 0; i < decodedPdfContent.length; i++) {
                            byteArray[i] = decodedPdfContent.charCodeAt(i);
                        }
                        var blob = new Blob([byteArray.buffer], {
                            type: 'application/pdf'
                        });
                        var _pdfurl = URL.createObjectURL(blob);
 
                        if (!that._PDFViewer) {
                            that._PDFViewer = new PDFViewer({
                                width: "auto",
                                source: _pdfurl
                            });
                        } else {
                            that._PDFViewer = new PDFViewer({
                                width: "auto",
                                source: _pdfurl
                            });
                        }
                        BusyIndicator.hide();
                        that._PDFViewer.open();
                    }
                });
            }
        },
 
        onSelectionChange: function (oEvent) {
            this.selectedDoc = oEvent.mParameters.listItem.getBindingContext().sPath.split("'")[1];
            this.byId("_IDGenButton4").setEnabled(true);
        }
 
    });
});




