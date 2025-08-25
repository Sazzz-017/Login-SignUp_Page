sap.ui.define([
  "sap/ui/core/mvc/Controller"
], function(Controller) {
  "use strict";
  return Controller.extend("countui.controller.View1", {
    onSignUp: function() {
      var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
      oRouter.navTo("View2");  // "View2" is the route name in manifest.json
    },
    onLogin: function () {
    var oInp1 = this.byId("inp2");
    var val1 = oInp1.getValue();
    var oInp2 = this.byId("inp3");
    var val2 = oInp2.getValue();
    var oModel = this.getOwnerComponent().getModel("usermodel");
    var checkid = oModel.getProperty("/user/id");
    var checkpassword = oModel.getProperty("/user/password");
    if(val1===checkid&&val2===checkpassword){
        this.getOwnerComponent().getRouter().navTo("Home");
    }
    else{
         setTimeout(function () {
        sap.m.MessageToast.show("Wrong Credentials! Check your ID or Password");
    }, 1000);
    }
}

  });
});
