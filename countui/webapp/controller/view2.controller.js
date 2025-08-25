sap.ui.define([
  "sap/ui/core/mvc/Controller"
], function(Controller) {
  "use strict";
  return Controller.extend("countui.controller.View2", {
    onLogin: function() {
      var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
      oRouter.navTo("View1");  // "View2" is the route name in manifest.json
    },
    onSave: function(){
        var oInp1 = this.byId("inp12");
        var val1 = oInp1.getValue();
        var oInp2 = this.byId("inp22");
        var val2 = oInp2.getValue();
        var oInp3 = this.byId("inp32");
        var val3 = oInp3.getValue();
        var oInp4 = this.byId("inp42");
        var val4 = oInp4.getValue();
        var oInp5 = this.byId("inp52");
        var val5 = oInp5.getValue();
        if(val2){
            var oModel = this.getOwnerComponent().getModel("usermodel");
            oModel.setProperty("/user/id", val2);
            oModel.setProperty("/user/name", val1);
            oModel.setProperty("/user/sapEmail", val3);
            oModel.setProperty("/user/password", val4);

    setTimeout(function () {
        sap.m.MessageToast.show("Signup successful! User saved in model.");
    }, 1000);
        oInp1.setValue("");
        oInp2.setValue("");
        oInp3.setValue("");
        oInp4.setValue("");
        oInp5.setValue("");
        }
    }
  });
});
