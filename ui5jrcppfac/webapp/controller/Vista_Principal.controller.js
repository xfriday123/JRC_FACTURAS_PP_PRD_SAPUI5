sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/ui/unified/FileUploader",
    "sap/m/MessageToast",
    "sap/m/UploadCollectionParameter",
    "sap/ui/core/Fragment"
], function (Controller, JSONModel, FileUploader, MessageToast, UploadCollectionParameter, Fragment) {
    "use strict";

    return Controller.extend("nsjrcppfac.ui5jrcppfac.controller.Vista_Principal", {

        varTableURL: "",
        varTableDocument: "",
        varTableT_CEN: "",
        varTableT_CON: "",
        varTableT_CON_DET: "",
        varTableT_CRONOGRAMA: "",
        varTableT_CTR_DET: "",
        varTableT_DOC: "",
        varTableT_EMP: "",
        varTableT_FAC: "",
        varTableT_FAC_DET: "",
        varTableT_FAC_POS: "",
        varTableT_OC: "",
        varTableT_OC_DET: "",
        varTableT_TIP_CAR: "",
        varTableT_USER: "",
        varTableT_USUARIO_EMP: "",
        varTableT_USUARIO_PRO: "",
        varTableT_USUARIO_LOGIN: "",

        contPos: 0,
        contOC: 0,
        contDoc: 0,

        varContTabla1: 0,
        varContTabla2: 0,
        varContTabla3: 0,
        varContTabla4: 0,
        varContTabla5: 0,
        varEstado1: "V",
        varEstado2: "V",
        varEstado3: "V",
        varEstado4: "V",
        varObjeto1: "",
        token: "",

        onInit: function () {
            /* this.getRouter().getRoute("Vista_Principal").attachMatched(this._onRouteMatched, this); */
            this.getView().addStyleClass("sapUiSizeCompact");
            this.getView().byId("idTableItemFacturas").setSelectionMode("Single");
            this.getView().byId("idTableItemFacturas").setSelectionBehavior("RowOnly");
            this.getView().byId("idEliminar").addStyleClass("miIconoBlanco");
            //this.getView().byId("idLogOff").addStyleClass("miIconoBlanco");
            this.getView().byId("idNavMenu").addStyleClass("miIconoBlanco");
            this.getView().byId("idFilter").addStyleClass("miIconoBlanco");
            this.getView().byId("idMenuBar").addStyleClass("bg_fondoConImg");

            // Solo cargar una vez el fragmento header
            /* var oView = this.getView();
            if (!this.oHeaderFragment) {
                this.oHeaderFragment = Fragment.load({
                    id: oView.getId(), // para evitar colisión de IDs
                    name: "nsacpppfac.ui5acpppfac.view.fragments.header",
                    controller: this
                }).then(function (oFragment) {
                    // Agregar al contenedor headerContainer de la vista
                    this.byId("headerContainer").addItem(oFragment);
                    this.getView().byId("idMenuBar").removeStyleClass("bg_fondoSinImg");
                    this.getView().byId("idMenuBar").addStyleClass("bg_fondoConImg");
                    return oFragment;
                }.bind(this));
            } */

            var oRouter = this.getOwnerComponent().getRouter();
            oRouter.getRoute("Vista_Principal").attachPatternMatched(this._onRouteMatched2, this);
        },

        _onRouteMatched2: function (oEvent) {

            var oModel = this.getView().getModel("myParam");

            const oArgs = oEvent.getParameter("arguments");
            const o_sociedad = oArgs.sociedad;
            const o_empresa = oArgs.empresa;
            const o_proveedor = oArgs.proveedor;
            const o_factura = oArgs.factura;

            console.log("o_sociedad:", o_sociedad);
            console.log("o_empresa:", o_empresa);
            console.log("o_proveedor:", o_proveedor);
            console.log("o_factura:", o_factura);

            oModel.setProperty("/g_sociedad", o_sociedad);
            oModel.setProperty("/g_empresa", o_empresa);
            oModel.setProperty("/g_proveedor", o_proveedor);
            oModel.setProperty("/g_factura", o_factura);
        },

        f_obtener_numero_serie_factura: function (s_nombre, s_separador) {

            var varNumFactura = s_nombre;
            var varProductstxt = "";
            var vectorProductstxt = [];
            var llaveProductstxt = {};
            for (var k = 0; k < varNumFactura.length; k++) {
                if (varNumFactura.substring(k, k + 1) !== s_separador) {
                    varProductstxt = varProductstxt + varNumFactura.substring(k, k + 1);
                }
                if (varNumFactura.substring(k, k + 1) === s_separador || k === varNumFactura.length - 1) {
                    llaveProductstxt = {};
                    llaveProductstxt.Dato = varProductstxt;
                    vectorProductstxt.push(llaveProductstxt);
                    varProductstxt = "";
                }
            }

            return vectorProductstxt;
        },

        f_anadir_ceros: function (s_valor) {

            var o_respuesta = "";

            if (s_valor.length === 1) {
                o_respuesta = "0000000" + s_valor;
            } else if (s_valor.length === 2) {
                o_respuesta = "000000" + s_valor;
            } else if (s_valor.length === 3) {
                o_respuesta = "00000" + s_valor;
            } else if (s_valor.length === 4) {
                o_respuesta = "0000" + s_valor;
            } else if (s_valor.length === 5) {
                o_respuesta = "000" + s_valor;
            } else if (s_valor.length === 6) {
                o_respuesta = "00" + s_valor;
            } else if (s_valor.length === 7) {
                o_respuesta = "0" + s_valor;
            } else if (s_valor.length === 8) {
                o_respuesta = "" + s_valor;
            }

            return o_respuesta;
        },

        pressDocumento: function (evt) {
            /*var oHeaders = { 'X-CSRF-Token': this.token };
            var objeto = evt.getSource().getBindingContext("myParam").getObject();
            var filename = objeto.NOMBRE_DOC;
            //var uri = "/DOCUMENT/6d47b482a30ca504bfdf66d5/root/" + filename;
            var uri = "" + this.varTableDocument + "/" + filename;
            console.log(objeto);
            console.log(uri);
            $.ajax("" + this.varTableDocumentConsultar + "" + filename, {
                method: 'GET',
                headers: oHeaders,
                success: function (response) {
                    console.log(response);
                    response = response.toString();
                    response = response.split("<t1>");
                    response = response[1];
                    response = response.split("</t1>");
                    response = response[0];
                    var vectorReg = response.split("|");
                    console.log(vectorReg);
                    if (vectorReg.length > 1) {
                        var link = document.createElement("a");
                        link.download = filename;
                        link.href = uri;
                        document.body.appendChild(link);
                        link.click();
                        document.body.removeChild(link);
                    } else {
                        sap.m.MessageToast.show("No existe el documento " + filename + ".");
                    }
                }.bind(this),
                error: function (err) {
                    console.log(err);
                    sap.m.MessageToast.show("No se pudo eliminar el documento " + filename + ".");

                }.bind(this)
            });*/
            var objeto = evt.getSource().getBindingContext("myParam").getObject();
            console.log(objeto);

            var v_nombre_fichero = objeto.NOMBRE_DOC;
            var v_base64_descarga = objeto.B64_ADJ;

            if (v_base64_descarga === "") {
                sap.m.MessageToast.show("No hay archivo adjunto para descargar.");
                return;
            }

            // Crear un enlace temporal para descargar el archivo
            var link = document.createElement("a");
            //link.href = "data:" + sMimeType + ";base64," + sBase64;
            link.href = "data:application/octet-stream;base64," + v_base64_descarga;
            //link.download = sFileName;
            link.download = v_nombre_fichero;
            link.click();

            // Limpieza
            link.remove();
        },

        handleTitlePress: function (evt) {
            var factura = this.getView().byId("ohFac").getBindingContext("myParam").getObject().ID_FACTURA;

            var filename = factura + ".xml";
            //var uri = "/DOCUMENT/6d47b482a30ca504bfdf66d5/root/" + filename;
            //var uri = "" + this.varTableDocument + "/" + filename;
            /* var uri = "/dms/" + filename; //MM-AJUSTES-20250603
            var link = document.createElement("a");
            link.download = filename;
            link.href = uri;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link); */

            // PARAMETRO SOLO PARA ADMIN
            var oModel = this.getView().getModel("myParam");
            let o_tipo_de_usuario = oModel.getProperty("/listTipoDeUsuario");
            let o_param_tipo_de_usuario = o_tipo_de_usuario === "GADM" ? "&USR=" + oModel.getProperty("/usuarioLoginID") : "";

            this.getView().setBusy(true); //MM-AJUSTES-20250603
            $.ajax({ //MM-AJUSTES-20250603
                type: "GET",
                url: "/dms/getAdj.php?ADJ=" + filename + "" + "" + o_param_tipo_de_usuario,
                success: function (response) {
                    var oModel = this.getView().getModel("myParam");
                    console.log(JSON.parse(response));
                    this.getView().setBusy(false);

                    var v_nombre_fichero = JSON.parse(response).DESC_ADJ;
                    var v_base64_descarga = JSON.parse(response).B64_ADJ;

                    if (v_base64_descarga === "") {
                        sap.m.MessageToast.show("No hay archivo adjunto para descargar.");
                        return;
                    }

                    // Crear un enlace temporal para descargar el archivo
                    var link = document.createElement("a");
                    //link.href = "data:" + sMimeType + ";base64," + sBase64;
                    link.href = "data:application/octet-stream;base64," + v_base64_descarga;
                    //link.download = sFileName;
                    link.download = v_nombre_fichero;
                    link.click();

                    // Limpieza
                    link.remove();
                }.bind(this),
                error: function (oError) {
                    console.log(oError);
                    this.getView().setBusy(false);
                }.bind(this)
            });
        },

        obtenerErrorOdata2: function (response, titulo2, mensaje2) {
            var clistErroresSubTitulo = "";
            var clistErroresTitulo = "";
            try {
                var responseText = response.responseText;
                var parser = new DOMParser();
                var xmlDoc = parser.parseFromString(responseText, "text/xml");
                var message = xmlDoc.getElementsByTagName("error")[0].textContent;
                clistErroresTitulo = "(" + response.statusCode + ") " + response.statusText;
                clistErroresSubTitulo = message;
            } catch (err) {
                clistErroresTitulo = titulo2;
                clistErroresSubTitulo = mensaje2;
            }
            var dialog = new sap.m.Dialog({
                title: clistErroresTitulo,
                type: "Message",
                state: "Error",
                icon: "sap-icon://add-document",
                content: new sap.m.Text({
                    text: clistErroresSubTitulo.toString()
                }),
                beginButton: new sap.m.Button({
                    text: "Aceptar",
                    press: function () {
                        dialog.close();
                    }.bind(this)
                }),
                afterClose: function () {
                    dialog.destroy();
                }
            });
            dialog.open();

        },
        getRouter: function () {

            return sap.ui.core.UIComponent.getRouterFor(this);
        },
        onSearchFac: function (oEvt) {

            var aFilters = [];
            var sQuery = oEvt.getSource().getValue();
            if (sQuery && sQuery.length > 0) {
                var filter = new sap.ui.model.Filter("ID_FACTURA", sap.ui.model.FilterOperator.Contains, sQuery);
                aFilters.push(filter);
            }

            // Actualiza la lista
            var list = this.byId("idListMaster1");
            var binding = list.getBinding("items");
            binding.filter(aFilters, "Application");
        },
        onSearchFac2: function (s_factura) {

            s_factura = s_factura.trim() === "" ? "Ninguno" : s_factura;

            var aFilters = [];
            var filter = new sap.ui.model.Filter("ID_FACTURA", sap.ui.model.FilterOperator.Contains, s_factura);
            aFilters.push(filter);

            // Actualiza la lista
            var list = this.byId("idListMaster1");
            var binding = list.getBinding("items");
            binding.filter(aFilters, "Application");
        },
        onSearchObjeto: function (oEvt) {

            var aFilters = [];
            var sQuery = oEvt.getSource().getValue();
            if (sQuery && sQuery.length > 0) {
                var filter = new sap.ui.model.Filter("NOMBRE_DOC", sap.ui.model.FilterOperator.Contains, sQuery);
                aFilters.push(filter);
            }

            // Actualiza la lista
            var list = this.byId("idListDocumentos");
            var binding = list.getBinding("items");
            binding.filter(aFilters, "Application");
        },

        metTipoDeFechas: function () {

            var oView = this.getView();
            var oModel = oView.getModel("myParam");

            var today = new Date();
            var aa = today.getFullYear();

            oModel.setProperty("/oGlobalTipoFechaAnio01", aa);
            console.log(oModel.getProperty("/oGlobalTipoFechaAnio01"));
        },

        getDataRucEmpresa: function () {

            var oView = this.getView();
            var oModel = oView.getModel("myParam");
            oView.setModel(oModel);

            //var url = "/odatabnv/odata2.svc/";
            var url = "" + this.varTableURL + "/";
            var oModelJson = new sap.ui.model.odata.v2.ODataModel(url, true);
            //oModelJson.read("/T_CENs?$format=json", {
            /*oModelJson.read("/" + this.varTableT_CEN + "?$format=json", {*/
            $.ajax({
                type: "GET",
                url: "/cpdb2/getDM.php",
                success: function (response) {
                    const data = JSON.parse(response);
                    console.log(data);
                    let tamTabla = data.T_SOC;

                    let o_param_sociedad = oModel.getProperty("/g_sociedad");
                    let o_param_nif_emp = oModel.getProperty("/g_empresa");

                    var vector = [];
                    var llave = {};
                    for (var i = 0; i < tamTabla.length; i++) {
                        if (tamTabla[i].SOCIEDAD === o_param_sociedad && tamTabla[i].NIF_EM === o_param_nif_emp) {
                            llave = {};
                            llave.descripcion = tamTabla[i].DES_EM;
                            llave.codigo = tamTabla[i].NIF_EM;
                            llave.sociedad = tamTabla[i].SOCIEDAD;
                            vector.push(llave);
                        }
                    }
                    vector.sort((a, b) => (a.descripcion > b.descripcion) ? 1 : ((b.descripcion > a.descripcion) ? -1 : 0));
                    oModel.setProperty("/usuarioRuc", vector[0].codigo);
                    oModel.setProperty("/usuarioSociedad", vector[0].sociedad);
                    oModel.setProperty("/listaEmpresasRUC", vector);

                    oModel.setSizeLimit(1000);
                    var idComboTipoDoc = this.getView().byId("idRUC");
                    idComboTipoDoc.getBinding("items").refresh(true);
                    var firstItem = idComboTipoDoc.getItems()[0];
                    idComboTipoDoc.setSelectedItem(firstItem, true);
                    var varRUC = this.getView().byId("idRUC").getSelectedItem();
                    var descripcion = varRUC.getBindingContext("myParam").getObject().descripcion;
                    console.log(varRUC);
                    oModel.setProperty("/usuarioRucDes", descripcion);
                    this.getView().byId("idRUC").setValueState("None");

                    this.getView().byId("idTextoSociedad").setText(vector[0].codigo + " - " + vector[0].descripcion);
                    oModel.setProperty("/textoSociedadVistas", vector[0].codigo + " - " + vector[0].descripcion);

                    $.ajax({
                        type: "GET",
                        url: "/cpdb2/getDM.php?SOC=" + vector[0].sociedad,
                        success: function (response) {
                            const data = JSON.parse(response);
                            console.log(data);

                            var valor = data.T_USER[0].GPO_AUT === "GADM" ? oModel.getProperty("/usuarioLoginDescripcionRuc") : data.T_USER[0].DESC_EMP_USR;
                            var valor2 = data.T_USER[0].GPO_AUT === "GADM" ? oModel.getProperty("/usuarioLogin") : data.T_USER[0].NIF_EMP_USR;
                            var valor3 = data.T_USER[0].GPO_AUT;
                            var valor4 = data.T_USER[0].ID_USR;
                            var productInput = this.getView().byId("productInputEstan");
                            productInput.setText(valor2 + " - " + valor);
                            oModel.setProperty("/textoProveedorVistas", valor2 + " - " + valor);
                            oModel.setProperty("/usuarioLogin", valor2);
                            sap.m.MessageToast.show("Se actualizó el RUC del proveedor : " + valor2);
                            oModel.setProperty("/usuarioLoginDescripcionRuc", valor);
                            oModel.setProperty("/listUsuario", valor2);
                            oModel.setProperty("/listTipoDeUsuario", valor3);
                            oModel.setProperty("/listTipoDeUsuarioID", valor4);

                            this.getDataUser2(data.T_USER);

                        }.bind(this),
                        error: function (oError) {
                            console.log(oError)
                        }.bind(this)
                    });

                    this.varGlobalContadorIniS++;
                    if ((this.varGlobalContadorIniS + this.varGlobalContadorIniE) === 3) {
                        this.getView().setBusy(false);
                    }
                }.bind(this),
                error: function (oError) {
                    this.varGlobalContadorIniE++;
                    if ((this.varGlobalContadorIniS + this.varGlobalContadorIniE) === 3) {
                        this.getView().setBusy(false);
                    }
                    oModel.setProperty("/listaEmpresasRUC", []);
                    // Mensaje de Alerta de que termino el tiempo de sesión
                    var dialogMensajeSesion = new sap.m.Dialog({
                        draggable: true,
                        resizable: true,
                        contentWidth: "auto",
                        title: "Mensaje de alerta",
                        content: [
                            new sap.m.Label({
                                text: "No se pudo establecer conexión con la base de datos. Por favor, acceder nuevamente o contactarse con el área de TI.",
                                wrapping: true,
                                width: "100%"
                            })
                        ],
                        state: "Warning",
                        type: "Message",
                        endButton: new sap.m.Button({
                            press: function () {
                                window.location.reload();
                                dialogMensajeSesion.close();
                            }.bind(this),
                            text: "Aceptar"
                        }),
                        afterClose: function () {
                            dialogMensajeSesion.destroy();
                        },
                        verticalScrolling: false
                    });
                    dialogMensajeSesion.open();
                }.bind(this)
            });
        },

        getDataRucEmpresa2: function (s_ruc_emp) {

            var oView = this.getView();
            var oModel = oView.getModel("myParam");
            oView.setModel(oModel);

            //var url = "/odatabnv/odata2.svc/";
            var url = "" + this.varTableURL + "/";
            var oModelJson = new sap.ui.model.odata.v2.ODataModel(url, true);
            //oModelJson.read("/T_CENs?$format=json", {
            /*oModelJson.read("/" + this.varTableT_CEN + "?$format=json", {*/
            $.ajax({
                type: "GET",
                url: "/cpdb2/getDM.php",
                success: function (response) {
                    const data = JSON.parse(response);
                    console.log(data);
                    let tamTabla = data.T_SOC;

                    let o_param_sociedad = "1100";
                    let o_param_nif_emp = "20461642706";

                    var vector = [];
                    var llave = {};
                    for (var i = 0; i < tamTabla.length; i++) {
                        if (tamTabla[i].SOCIEDAD === o_param_sociedad && tamTabla[i].NIF_EM === o_param_nif_emp) {
                            llave = {};
                            llave.descripcion = tamTabla[i].DES_EM;
                            llave.codigo = tamTabla[i].NIF_EM;
                            llave.sociedad = tamTabla[i].SOCIEDAD;
                            vector.push(llave);
                        }
                    }
                    vector.sort((a, b) => (a.descripcion > b.descripcion) ? 1 : ((b.descripcion > a.descripcion) ? -1 : 0));
                    oModel.setProperty("/usuarioRuc", vector[0].codigo);
                    oModel.setProperty("/usuarioSociedad", vector[0].sociedad);
                    oModel.setProperty("/listaEmpresasRUC", vector);

                    oModel.setSizeLimit(1000);
                    var idComboTipoDoc = this.getView().byId("idRUC");
                    idComboTipoDoc.getBinding("items").refresh(true);
                    var firstItem = idComboTipoDoc.getItems()[0];
                    idComboTipoDoc.setSelectedItem(firstItem, true);
                    var varRUC = this.getView().byId("idRUC").getSelectedItem();
                    var descripcion = varRUC.getBindingContext("myParam").getObject().descripcion;
                    console.log(varRUC);
                    oModel.setProperty("/usuarioRucDes", descripcion);
                    this.getView().byId("idRUC").setValueState("None");

                    this.getView().byId("idTextoSociedad").setText(vector[0].codigo + " - " + vector[0].descripcion);
                    oModel.setProperty("/textoSociedadVistas", vector[0].codigo + " - " + vector[0].descripcion);

                    $.ajax({
                        type: "GET",
                        url: "/cpdb2/getDM.php?SOC=" + vector[0].sociedad,
                        success: function (response) {
                            const data = JSON.parse(response);
                            console.log(data);

                            var valor = data.T_USER[0].GPO_AUT === "GADM" ? oModel.getProperty("/usuarioLoginDescripcionRuc") : data.T_USER[0].DESC_EMP_USR;
                            var valor2 = data.T_USER[0].GPO_AUT === "GADM" ? oModel.getProperty("/usuarioLogin") : data.T_USER[0].NIF_EMP_USR;
                            var valor3 = data.T_USER[0].GPO_AUT;
                            var valor4 = data.T_USER[0].ID_USR;
                            var productInput = this.getView().byId("productInputEstan");
                            productInput.setText(valor2 + " - " + valor);
                            oModel.setProperty("/textoProveedorVistas", valor2 + " - " + valor);
                            oModel.setProperty("/usuarioLogin", valor2);
                            sap.m.MessageToast.show("Se actualizó el RUC del proveedor : " + valor2);
                            oModel.setProperty("/usuarioLoginDescripcionRuc", valor);
                            oModel.setProperty("/listUsuario", valor2);
                            oModel.setProperty("/listTipoDeUsuario", valor3);
                            oModel.setProperty("/listTipoDeUsuarioID", valor4);

                            this.getDataUser2(data.T_USER);

                        }.bind(this),
                        error: function (oError) {
                            console.log(oError)
                        }.bind(this)
                    });

                    this.varGlobalContadorIniS++;
                    if ((this.varGlobalContadorIniS + this.varGlobalContadorIniE) === 3) {
                        this.getView().setBusy(false);
                    }
                }.bind(this),
                error: function (oError) {
                    this.varGlobalContadorIniE++;
                    if ((this.varGlobalContadorIniS + this.varGlobalContadorIniE) === 3) {
                        this.getView().setBusy(false);
                    }
                    oModel.setProperty("/listaEmpresasRUC", []);
                    // Mensaje de Alerta de que termino el tiempo de sesión
                    var dialogMensajeSesion = new sap.m.Dialog({
                        draggable: true,
                        resizable: true,
                        contentWidth: "auto",
                        title: "Mensaje de alerta",
                        content: [
                            new sap.m.Label({
                                text: "No se pudo establecer conexión con la base de datos. Por favor, acceder nuevamente o contactarse con el área de TI.",
                                wrapping: true,
                                width: "100%"
                            })
                        ],
                        state: "Warning",
                        type: "Message",
                        endButton: new sap.m.Button({
                            press: function () {
                                //this.getRouter().navTo("Vista_Login");
                                window.location.reload();
                                dialogMensajeSesion.close();
                            }.bind(this),
                            text: "Aceptar"
                        }),
                        afterClose: function () {
                            dialogMensajeSesion.destroy();
                        },
                        verticalScrolling: false
                    });
                    dialogMensajeSesion.open();
                }.bind(this)
            });


        },

        fun_descripcion_proveedor: function (s_codigo) {

            var oModel = this.getView().getModel("myParam");
            var oDataProveedores = oModel.getProperty("/listaProveedoresRUC");

            var o_respuesta = "";

            oDataProveedores.forEach(reg => {
                if (reg.codigo === s_codigo) {
                    o_respuesta = reg.descripcion;
                }
            });

            return o_respuesta;
        },

        f_acepta_ayuda_busqueda_proveedor: function (s_codigo) { //MM-AJUSTES-20240923

            var oModel = this.getView().getModel("myParam");

            console.log('asfa');
            var v_codigo_cliente = s_codigo;
            var v_descripcion_cliente = this.fun_descripcion_proveedor(s_codigo);

            console.log('v_codigo_cliente');
            console.log(v_codigo_cliente);
            console.log('v_descripcion_cliente');
            console.log(v_descripcion_cliente);

            var valor = v_descripcion_cliente;
            var valor2 = v_codigo_cliente;
            var productInput = this.getView().byId("productInput");
            productInput.setText(valor2 + " - " + valor); //MM-20250203
            oModel.setProperty("/textoProveedorVistas", valor2 + " - " + valor);
            oModel.setProperty("/usuarioLogin", valor2);
            oModel.setProperty("/usuarioLoginID", this.fun_buscar_id_proveedor(valor2));
            sap.m.MessageToast.show("Se actualizó el RUC del proveedor : " + valor2);
            oModel.setProperty("/usuarioLoginDescripcionRuc", valor);

            oModel.setProperty("/listOpcUsuario/cOpcUsuario", "1");
            oModel.setProperty("/listUsuario", valor2);
        },

        fun_buscar_id_proveedor: function (s_usu) {

            var oModel = this.getView().getModel("myParam");

            let o_data = oModel.getProperty("/listaProveedoresRUC");
            let o_respuesta = "";

            o_data.forEach(reg => {
                if (reg.codigo === s_usu) {
                    o_respuesta = reg.ID;
                }
            });

            return o_respuesta;
        },

        getDataUser2: function (s_t_user) {

            var oView = this.getView();
            var oModel = oView.getModel("myParam");
            oView.setModel(oModel);

            this.getView().byId("productInput").setVisible(false); //MM-20250203

            //var url = "/odatabnv/odata2.svc/";
            var url = "" + this.varTableURL + "/";
            var oModelJson = new sap.ui.model.odata.v2.ODataModel(url, true);

            // PARAMETRO SOLO PARA ADMIN
            let o_tipo_de_usuario = oModel.getProperty("/listTipoDeUsuario");
            let o_param_tipo_de_usuario = o_tipo_de_usuario === "GADM" ? "&USR=" + oModel.getProperty("/listTipoDeUsuarioID") : "";

            if (o_tipo_de_usuario !== "GADM") {

                const data = s_t_user;
                console.log(data);

                let o_vector = [];
                let o_llave = {};
                data.forEach(reg => {
                    o_llave = {};
                    o_llave.AUTORIZACION = reg.GPO_AUT === "GADM" ? "ADMIN" : "ESTAN";
                    o_llave.EMAIL = "";
                    o_llave.ESTADO = "";
                    o_llave.ESTADOG = "";
                    o_llave.LIFNR = "";
                    o_llave.MONTO_MAXIMO = "";
                    o_llave.NOM_USUARIO = reg.GPO_AUT === "GADM" ? reg.ID_USR : reg.DESC_EMP_USR;
                    o_llave.SEC_1 = "";
                    o_llave.SEC_2 = "";
                    o_llave.SEC_3 = "";
                    o_llave.SEC_4 = "";
                    o_llave.SEC_5 = "";
                    o_llave.SEC_6 = "";
                    o_llave.SEC_7 = "";
                    o_llave.SEC_8 = "";
                    o_llave.TIPO_CARGA = "";
                    o_llave.TOLERANCIA = "";
                    o_llave.US_CONTRASENA = "";
                    o_llave.US_CONTRASENA2 = "";
                    o_llave.ID_USR = reg.ID_USR;
                    o_llave.US_USUARIO = reg.GPO_AUT === "GADM" ? reg.ID_USR : reg.NIF_EMP_USR;
                    o_vector.push(o_llave);
                });
                console.log(o_vector);

                var oModelJSON = o_vector;
                console.log(oModelJSON);
                var tamTabla = oModelJSON.length;
                var vector = [];
                var llave = {};
                for (var i = 0; i < tamTabla; i++) {
                    llave = {};
                    llave.descripcion = oModelJSON[i].NOM_USUARIO;
                    llave.codigo = oModelJSON[i].US_USUARIO;
                    llave.tipo = oModelJSON[i].AUTORIZACION;
                    llave.ID = oModelJSON[i].ID_USR;
                    vector.push(llave);
                }
                var model = this.getView().getModel();
                model.setSizeLimit(500);
                oModel.setProperty("/listaProveedoresRUC", vector);

                var varTamCodigoRucProv = oModel.getProperty("/listaProveedoresRUC");
                var varTamCodigoRucProvLogin = oModel.getProperty("/usuarioLogin");
                var varTamCodigoRucProvLoginAlter = oModel.getProperty("/usuarioLoginAlternativo");
                var varopcValidarExisteRUC = "N";
                for (var z = 0; z < varTamCodigoRucProv.length; z++) {
                    var varCodiProveedor = oModel.getProperty("/listaProveedoresRUC/" + z + "/codigo");
                    var varAdminiProveedor = oModel.getProperty("/listaProveedoresRUC/" + z + "/descripcion");
                    var varAdminiTipo = oModel.getProperty("/listaProveedoresRUC/" + z + "/tipo");
                    if (varTamCodigoRucProvLoginAlter === varCodiProveedor && varAdminiTipo === "ADMIN") {
                        varopcValidarExisteRUC = "S";
                    } else if (varTamCodigoRucProvLoginAlter === varCodiProveedor && varAdminiTipo === "ESTAN") {
                        varopcValidarExisteRUC = "N";
                        oModel.setProperty("/usuario_empresa_des", varAdminiProveedor);
                    }
                }
                if (varopcValidarExisteRUC === "S") {

                    var varTamCodigoRucProvLogin1 = "";
                    if (oModel.getProperty("/listOpcUsuario/cOpcUsuario") === "0") {
                        varTamCodigoRucProvLogin1 = varTamCodigoRucProvLogin;
                    } else if (oModel.getProperty("/listOpcUsuario/cOpcUsuario") === "1") {
                        varTamCodigoRucProvLogin1 = oModel.getProperty("/listUsuario");
                    }

                    for (var k = 0; k < varTamCodigoRucProv.length; k++) {
                        if (oModel.getProperty("/listaProveedoresRUC/" + k + "/codigo") == varTamCodigoRucProvLogin1) {

                            var valor1 = oModel.getProperty("/listaProveedoresRUC/" + k + "/descripcion");
                            var valor2 = oModel.getProperty("/listaProveedoresRUC/" + k + "/codigo");
                            oModel.setProperty("/usuarioLoginDescripcionRuc", valor1);

                            var productInput = this.getView().byId("productInput");
                            productInput.setText(valor2 + " - " + valor1);
                            oModel.setProperty("/textoProveedorVistas", valor2 + " - " + valor1);
                        }
                    }

                    this.getView().byId("productInput").setVisible(true);
                    this.getView().byId("idTextoProveedor").setText("Administrador");
                    this.getView().byId("productInputEstan").setVisible(false);
                } else {
                    this.getView().byId("productInput").setVisible(false);
                    this.getView().byId("idTextoProveedor").setText("Proveedor");
                    oModel.setProperty("/listUsuario", oModel.getProperty("/usuarioLogin3"));
                    oModel.setProperty("/usuarioLogin", oModel.getProperty("/usuarioLogin3"));
                    oModel.setProperty("/usuarioLoginDescripcionRuc", oModel.getProperty("/usuario_empresa_des"));
                    for (var k = 0; k < varTamCodigoRucProv.length; k++) {
                        if (oModel.getProperty("/listaProveedoresRUC/" + k + "/codigo") == oModel.getProperty("/usuarioLogin3")) {

                            var valor1 = oModel.getProperty("/listaProveedoresRUC/" + k + "/descripcion");
                            var valor2 = oModel.getProperty("/listaProveedoresRUC/" + k + "/codigo");
                            oModel.setProperty("/usuarioLoginDescripcionRuc", valor1);

                            var productInput = this.getView().byId("productInputEstan");
                            productInput.setText(valor2 + " - " + valor1);
                            oModel.setProperty("/textoProveedorVistas", valor2 + " - " + valor1);
                        }
                    }
                    this.getView().byId("productInputEstan").setVisible(true);
                }
                this._onRouteMatched();


            } else {
                new Promise((resolve, reject) => {
                    $.ajax({
                        type: "GET",
                        async: false,
                        url: "/cpdb2/getProvAdmin.php?SOC=" + oModel.getProperty("/usuarioSociedad") + o_param_tipo_de_usuario,
                        success: function (response) {
                            const data = JSON.parse(response).T_USER;
                            console.log(data);

                            let o_vector = [];
                            let o_llave = {};
                            data.forEach(reg => {
                                o_llave = {};
                                o_llave.AUTORIZACION = reg.GPO_AUT === "GADM" ? "ADMIN" : "ESTAN";
                                o_llave.EMAIL = "";
                                o_llave.ESTADO = "";
                                o_llave.ESTADOG = "";
                                o_llave.LIFNR = "";
                                o_llave.MONTO_MAXIMO = "";
                                o_llave.NOM_USUARIO = reg.GPO_AUT === "GADM" ? reg.ID_USR : reg.DESC_EMP_USR;
                                o_llave.SEC_1 = "";
                                o_llave.SEC_2 = "";
                                o_llave.SEC_3 = "";
                                o_llave.SEC_4 = "";
                                o_llave.SEC_5 = "";
                                o_llave.SEC_6 = "";
                                o_llave.SEC_7 = "";
                                o_llave.SEC_8 = "";
                                o_llave.TIPO_CARGA = "";
                                o_llave.TOLERANCIA = "";
                                o_llave.US_CONTRASENA = "";
                                o_llave.US_CONTRASENA2 = "";
                                o_llave.ID_USR = reg.ID_USR;
                                o_llave.US_USUARIO = reg.GPO_AUT === "GADM" ? reg.ID_USR : reg.NIF_EMP_USR;
                                o_vector.push(o_llave);
                            });
                            console.log(o_vector);

                            var oModelJSON = o_vector;
                            console.log(oModelJSON);
                            var tamTabla = oModelJSON.length;
                            var vector = [];
                            var llave = {};
                            for (var i = 0; i < tamTabla; i++) {
                                llave = {};
                                llave.descripcion = oModelJSON[i].NOM_USUARIO;
                                llave.codigo = oModelJSON[i].US_USUARIO;
                                llave.tipo = oModelJSON[i].AUTORIZACION;
                                llave.ID = oModelJSON[i].ID_USR;
                                vector.push(llave);
                            }
                            var model = this.getView().getModel();
                            model.setSizeLimit(500);
                            oModel.setProperty("/listaProveedoresRUC", vector);

                            var varTamCodigoRucProv = oModel.getProperty("/listaProveedoresRUC");
                            var varTamCodigoRucProvLogin = oModel.getProperty("/usuarioLogin");
                            var varTamCodigoRucProvLoginAlter = oModel.getProperty("/usuarioLoginAlternativo");
                            var varopcValidarExisteRUC = "N";
                            for (var z = 0; z < varTamCodigoRucProv.length; z++) {
                                var varCodiProveedor = oModel.getProperty("/listaProveedoresRUC/" + z + "/codigo");
                                var varAdminiProveedor = oModel.getProperty("/listaProveedoresRUC/" + z + "/descripcion");
                                var varAdminiTipo = oModel.getProperty("/listaProveedoresRUC/" + z + "/tipo");
                                if (varTamCodigoRucProvLoginAlter === varCodiProveedor && varAdminiTipo === "ADMIN") {
                                    varopcValidarExisteRUC = "S";
                                } else if (varTamCodigoRucProvLoginAlter === varCodiProveedor && varAdminiTipo === "ESTAN") {
                                    varopcValidarExisteRUC = "N";
                                    oModel.setProperty("/usuario_empresa_des", varAdminiProveedor);
                                }
                            }
                            if (varopcValidarExisteRUC === "S") {

                                var varTamCodigoRucProvLogin1 = "";
                                if (oModel.getProperty("/listOpcUsuario/cOpcUsuario") === "0") {
                                    varTamCodigoRucProvLogin1 = varTamCodigoRucProvLogin;
                                } else if (oModel.getProperty("/listOpcUsuario/cOpcUsuario") === "1") {
                                    varTamCodigoRucProvLogin1 = oModel.getProperty("/listUsuario");
                                }

                                for (var k = 0; k < varTamCodigoRucProv.length; k++) {
                                    if (oModel.getProperty("/listaProveedoresRUC/" + k + "/codigo") == varTamCodigoRucProvLogin1) {

                                        var valor1 = oModel.getProperty("/listaProveedoresRUC/" + k + "/descripcion");
                                        var valor2 = oModel.getProperty("/listaProveedoresRUC/" + k + "/codigo");
                                        oModel.setProperty("/usuarioLoginDescripcionRuc", valor1);

                                        var productInput = this.getView().byId("productInput");
                                        productInput.setText(valor2 + " - " + valor1);
                                        oModel.setProperty("/textoProveedorVistas", valor2 + " - " + valor1);
                                    }
                                }

                                this.getView().byId("productInput").setVisible(true);
                                this.getView().byId("idTextoProveedor").setText("Administrador");
                                this.getView().byId("productInputEstan").setVisible(false);
                            } else {
                                this.getView().byId("productInput").setVisible(false);
                                this.getView().byId("idTextoProveedor").setText("Proveedor");
                                oModel.setProperty("/listUsuario", oModel.getProperty("/usuarioLogin3"));
                                oModel.setProperty("/usuarioLogin", oModel.getProperty("/usuarioLogin3"));
                                oModel.setProperty("/usuarioLoginDescripcionRuc", oModel.getProperty("/usuario_empresa_des"));
                                for (var k = 0; k < varTamCodigoRucProv.length; k++) {
                                    if (oModel.getProperty("/listaProveedoresRUC/" + k + "/codigo") == oModel.getProperty("/usuarioLogin3")) {

                                        var valor1 = oModel.getProperty("/listaProveedoresRUC/" + k + "/descripcion");
                                        var valor2 = oModel.getProperty("/listaProveedoresRUC/" + k + "/codigo");
                                        oModel.setProperty("/usuarioLoginDescripcionRuc", valor1);

                                        var productInput = this.getView().byId("productInputEstan");
                                        productInput.setText(valor2 + " - " + valor1);
                                        oModel.setProperty("/textoProveedorVistas", valor2 + " - " + valor1);
                                    }
                                }
                                this.getView().byId("productInputEstan").setVisible(true);
                            }

                            this.f_acepta_ayuda_busqueda_proveedor(oModel.getProperty("/g_proveedor"));

                            this._onRouteMatched();

                        }.bind(this),
                        error: function (oError) {
                            console.log(oError);
                            oModel.setProperty("/listaProveedoresRUC", []);
                            var dialogMensajeSesion = new sap.m.Dialog({
                                draggable: true,
                                resizable: true,
                                contentWidth: "auto",
                                title: "Mensaje de alerta",
                                content: [
                                    new sap.m.Label({
                                        text: "No se pudo establecer conexión con la base de datos. Por favor, acceder nuevamente o contactarse con el área de TI.",
                                        wrapping: true,
                                        width: "100%"
                                    })
                                ],
                                state: "Warning",
                                type: "Message",
                                endButton: new sap.m.Button({
                                    press: function () {
                                        this.getRouter().navTo("Vista_Login");
                                        this.getView().setBusy(true);
                                        window.location.reload();
                                        dialogMensajeSesion.close();
                                        this.getView().setBusy(true);
                                    }.bind(this),
                                    text: "Aceptar"
                                }),
                                afterClose: function () {
                                    dialogMensajeSesion.destroy();
                                },
                                verticalScrolling: false
                            });
                            dialogMensajeSesion.open();
                        }.bind(this)
                    });
                });
            }
        },

        _onRouteMatched: function () {

            var oView = this.getView();
            var oModel = oView.getModel("myParam");
            oView.setModel(oModel);
            this.getView().byId("idTextoSociedad").setText(oModel.getProperty("/textoSociedadVistas"));
            this.getView().byId("productInput").setText(oModel.getProperty("/textoProveedorVistas"));
            this.getView().byId("productInputEstan").setText(oModel.getProperty("/textoProveedorVistas"));
            console.log(oModel.getProperty("/listTipoDeUsuario"))
            console.log(oModel.getProperty("/listTipoDeUsuarioID"))
            console.log(oModel.getProperty("/usuarioLoginID"))
            // Tablas
            this.varTableURL = oModel.getProperty("/listTablasOData/clistTablasODataURL");
            this.varTableDocumentConsultar = oModel.getProperty("/listTablasOData/clistTablasODataDocumentConsultar");
            this.varTableDocument = oModel.getProperty("/listTablasOData/clistTablasODataDocument");
            this.varTableT_CEN = oModel.getProperty("/listTablasOData/clistTablasODataT_CEN");
            this.varTableT_CON = oModel.getProperty("/listTablasOData/clistTablasODataT_CON");
            this.varTableT_CON_DET = oModel.getProperty("/listTablasOData/clistTablasODataT_CON_DET");
            this.varTableT_CRONOGRAMA = oModel.getProperty("/listTablasOData/clistTablasODataT_CRONOGRAMA");
            this.varTableT_CTR_DET = oModel.getProperty("/listTablasOData/clistTablasODataT_CTR_DET");
            this.varTableT_DOC = oModel.getProperty("/listTablasOData/clistTablasODataT_DOC");
            this.varTableT_EMP = oModel.getProperty("/listTablasOData/clistTablasODataT_EMP");
            this.varTableT_FAC = oModel.getProperty("/listTablasOData/clistTablasODataT_FAC");
            this.varTableT_FAC_DET = oModel.getProperty("/listTablasOData/clistTablasODataT_FAC_DET");
            this.varTableT_FAC_POS = oModel.getProperty("/listTablasOData/clistTablasODataT_FAC_POS");
            this.varTableT_OC = oModel.getProperty("/listTablasOData/clistTablasODataT_OC");
            this.varTableT_OC_DET = oModel.getProperty("/listTablasOData/clistTablasODataT_OC_DET");
            this.varTableT_TIP_CAR = oModel.getProperty("/listTablasOData/clistTablasODataT_TIP_CAR");
            this.varTableT_USER = oModel.getProperty("/listTablasOData/clistTablasODataT_USER");
            this.varTableT_USUARIO_EMP = oModel.getProperty("/listTablasOData/clistTablasODataT_USUARIO_EMP");
            this.varTableT_USUARIO_PRO = oModel.getProperty("/listTablasOData/clistTablasODataT_USUARIO_PRO");
            this.varTableT_USUARIO_LOGIN = oModel.getProperty("/listTablasOData/clistTablasODataT_USUARIO_LOGIN");

            oModel.setProperty("/usuarioLogin", oModel.getProperty("/listUsuario"));
            console.log(oModel.getProperty("/usuarioLogin"));

            var oProductDetail1PanelCabecera = this.getView().byId("ohFac");
            oProductDetail1PanelCabecera.setVisible(false);
            this.getView().byId("idEliminar").setVisible(false);
            var oProductDetail1PanelIconBar = this.getView().byId("idTabBarFac");
            oProductDetail1PanelIconBar.setVisible(false);
            this.getView().byId("idErrores").setVisible(false);
            this.inicioListaFacturas();

            this.varContTabla1 = 0;
            this.varContTabla2 = 0;
            this.varContTabla3 = 0;
            this.varContTabla4 = 0;
            this.varContTabla5 = 0;
            this.varEstado1 = "V";
            this.varEstado2 = "V";
            this.varEstado3 = "V";
            this.varEstado4 = "V";
            this.varObjeto1 = "";
        },

        btnBuscarItem2: function (oEvent) {
            // Llamar modelo
            var myParam = this.getView().getModel("myParam");
            var factura = myParam.getProperty("/listItemFacturas/0");

            var varUsuario = myParam.getProperty("/usuarioLogin");
            var varRUC = myParam.getProperty("/usuarioRuc");

            // Obtener los datos del Item selecconados

            // Obtener el ID principal de lo seleccionado

            var oTableItem = new sap.ui.table.Table({
                visibleRowCount: 5,
                alternateRowColors: true,
                selectionMode: "None",
                width: "69.3rem",
                rows: "{/clistItemsOrdenCompra}",
                noData: [
                    new sap.m.Text({
                        text: "Sin vales de ingreso asignados."
                    })
                ]
            });
            oTableItem.addColumn(new sap.ui.table.Column({
                width: "7rem", hAlign: "Center",
                label: new sap.m.Text({ text: "Fecha Ingreso" }),
                template: new sap.m.Text({ text: "{FEC_VALE}" })
            }));
            oTableItem.addColumn(new sap.ui.table.Column({
                width: "20rem", hAlign: "Center",
                label: new sap.m.Text({ text: "Material" }),
                template: new sap.ui.layout.VerticalLayout({
                    width: "100%",
                    content: [
                        new sap.m.Text({ text: "{DESCRIPCION}" }),
                        new sap.m.Text({ text: "{VALE_NUM}" })
                    ]
                })

            }));
            oTableItem.addColumn(new sap.ui.table.Column({
                width: "6rem", hAlign: "Center",
                label: new sap.m.Text({ text: "O.C." }),
                template: new sap.m.Text({ text: "{OC_NUMERO_ORDEN}" })
            }));
            oTableItem.addColumn(new sap.ui.table.Column({
                width: "5rem", hAlign: "Center",
                label: new sap.m.Text({ text: "Posición" }),
                template: new sap.m.Text({ text: "{DE_POSICION}" })
            }));
            oTableItem.addColumn(new sap.ui.table.Column({
                width: "8rem", hAlign: "Center",
                label: new sap.m.Text({ text: "Documento/H.E.S." }),
                template: new sap.m.Text({ text: "{VALE}" })
            }));

            oTableItem.addColumn(new sap.ui.table.Column({
                width: "8rem", hAlign: "Center",
                label: new sap.m.Text({ text: "Guía remisión" }),
                template: new sap.m.Text({ text: "{GUIA_REMISION}" })
            }));
            oTableItem.addColumn(new sap.ui.table.Column({
                width: "7rem", hAlign: "Center",
                label: new sap.m.Text({ text: "Cantidad" }),
                template: new sap.m.ObjectNumber({ number: "{CANTIDAD}" })
            }));
            oTableItem.addColumn(new sap.ui.table.Column({
                width: "9rem", hAlign: "Center",
                label: new sap.m.Text({ text: "Importe sin IGV" }),
                template: new sap.m.ObjectNumber({ number: "{PRECIO_ING}", unit: "{UND_MED}" })
            }));

            oTableItem.setModel(myParam);


            var oTableSubTotal = new sap.ui.table.Table({
                id: "idTableTotal",
                visibleRowCount: 1,
                alternateRowColors: true,
                selectionMode: "None",
                columnHeaderVisible: false,
                width: "69.3rem",
                rows: "{/subTotal}"
            });

            oTableSubTotal.addColumn(new sap.ui.table.Column({
                width: "7rem", hAlign: "Left",
                template: new sap.m.Text({ text: "" })
            }));
            oTableSubTotal.addColumn(new sap.ui.table.Column({
                width: "20rem", hAlign: "Left",
                template: new sap.m.Text({ text: "" })
            }));
            oTableSubTotal.addColumn(new sap.ui.table.Column({
                width: "8rem", hAlign: "Left",
                template: new sap.m.Text({ text: "" })
            }));
            oTableSubTotal.addColumn(new sap.ui.table.Column({
                width: "5rem", hAlign: "Left",
                template: new sap.m.Text({ text: "" })
            }));
            oTableSubTotal.addColumn(new sap.ui.table.Column({
                width: "6rem", hAlign: "Left",
                template: new sap.m.Text({ text: "" })
            }));
            oTableSubTotal.addColumn(new sap.ui.table.Column({
                width: "8rem", hAlign: "Left",
                template: new sap.m.Text({ text: "" })
            }));
            oTableSubTotal.addColumn(new sap.ui.table.Column({
                width: "7rem", hAlign: "Left",
                template: new sap.m.Label({ text: "Total", design: "Bold" })
            }));

            oTableSubTotal.addColumn(new sap.ui.table.Column({
                width: "7rem", hAlign: "Left",
                template: new sap.m.ObjectStatus({ text: "{total}", state: "Information" })
            }));
            oTableSubTotal.setModel(myParam);


            // var varPosicionFactura = oModel.getProperty(valObject + "/clistItemDetalleFacturaPosicion");
            // var varCodigoFactura = oModel.getProperty(valObject + "/clistItemDetalleFacturaCodigo");
            // var varDescripcionFactura = oModel.getProperty(valObject + "/clistItemDetalleFacturaDescripcion");
            // var varValortotalNetoFactura = oModel.getProperty(valObject + "/clistItemDetalleFacturaValortotalNetoXItem");

            var hbox = new sap.m.HBox({ justifyContent: "Center", width: "100%" });
            //hbox.addItem(oTable);
            var oDialogSelectItems = new sap.m.Dialog("idDialogSelectItems", {

                title: "Detalle de asignación",
                icon: "sap-icon://menu",
                contentWidth: "auto",
                resizable: true,
                draggable: true,
                type: "Message",
                content: [
                    hbox,
                    new sap.m.Toolbar({
                        width: "100%",
                        content: [
                            new sap.m.Label({
                                design: "Bold",
                                text: "Tabla de asignación por documento de ingreso"
                            }),
                            new sap.m.ToolbarSpacer({})
                        ]
                    }),

                    oTableItem,
                    oTableSubTotal
                ],
                endButton: new sap.m.Button({
                    text: 'Aceptar',
                    type: 'Transparent',
                    icon: 'sap-icon://accept',
                    press: function () {

                        myParam.setProperty("/clistItemsOrdenCompra", []);
                        myParam.setProperty("/subTotal", []);
                        oDialogSelectItems.close();
                    }.bind(this)
                }),
                afterClose: function () {
                    oDialogSelectItems.destroy();
                },
                afterOpen: function () {

                    var oThis = this;
                    var oModel = oThis.getView().getModel("myParam");

                    // PARAMETRO SOLO PARA ADMIN
                    let o_tipo_de_usuario = oModel.getProperty("/listTipoDeUsuario");
                    let o_param_tipo_de_usuario = o_tipo_de_usuario === "GADM" ? "&USR=" + oModel.getProperty("/usuarioLoginID") : "";

                    $.ajax({
                        type: "GET",
                        cache: false,
                        url: "/cpdb2/getIng.php?SOC=" + oModel.getProperty("/usuarioSociedad") + "&EST=X" + "&REF_DOC=" + factura.TIPO_DOC + "-" + factura.ID_FACTURA + o_param_tipo_de_usuario,
                        success: function (response) {
                            const data = JSON.parse(response).T_ING_DET;
                            console.log(data)

                            let o_vector = [];
                            let o_llave = {};
                            data.forEach(reg => {
                                o_llave = {};
                                o_llave.CANTIDAD = reg.CANT_ITEM;
                                o_llave.CODIGO = reg.COD_ITEM;
                                o_llave.DESCRIPCION = reg.DESC_ITEM;
                                o_llave.DE_DOC_MATERIAL = "";
                                o_llave.DE_HOJA_ENTRADA = "";
                                o_llave.DE_POSICION = reg.OC_ING_POS;
                                o_llave.DE_POS_DOC_MATERIAL = reg.POS_ING;
                                o_llave.EM_RUC = this.fun_obtener_ruc_empresa(reg.SOCIEDAD)
                                o_llave.FEC_VALE = reg.FEC_ING;
                                o_llave.GUIA_REMISION = "";
                                o_llave.ID_FACTURA = reg.REF_DOC.substring(3, reg.REF_DOC.length);
                                o_llave.OC_NUMERO_ORDEN = reg.OC_ING;
                                o_llave.POS_FACTURA = "";
                                o_llave.PRECIO_ING = reg.IMP_ITEM;
                                o_llave.PRE_UNI = "";
                                o_llave.PRE_VENTA = "";
                                o_llave.UND_MED = reg.MON_ITEM;
                                o_llave.US_RUC = reg.NIF_EMP_USR;
                                o_llave.VALE = "";
                                o_llave.VALE_NUM = "";
                                o_vector.push(o_llave);
                            });
                            console.log(o_vector);
                            myParam.setProperty("/clistItemsOrdenCompra", o_vector);

                            var total = 0;
                            for (var i = 0; i < o_vector.length; i++) {
                                total += parseFloat(o_vector[i].PRECIO_ING.toString().replace(',', ''), 10);
                            }
                            total = total.toFixed(2);
                            var subTotal = [];
                            var llaveSub = {};
                            llaveSub.total = total;
                            subTotal.push(llaveSub);
                            myParam.setProperty("/subTotal", subTotal);
                            oTableItem.getBinding("rows").refresh(true);
                            oTableSubTotal.getBinding("rows").refresh(true);

                        }.bind(this),
                        error: function (oError) {
                            console.log(oError);
                            myParam.setProperty("/clistItemsOrdenCompra", []);
                            myParam.setProperty("/subTotal", []);
                            oTableItem.getBinding("rows").refresh(true);
                            oTableSubTotal.getBinding("rows").refresh(true);

                            MessageToast.show("No se pudo establecer conexión con la base de datos. Por favor, acceder nuevamente o contactese con el área de TI (0004)");
                        }.bind(this)
                    });

                    //var url = "/odatabnv/odata2.svc/";
                    /* var url = "" + this.varTableURL + "/";
                    var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
                    var filters = [];
                    var filter;
                    filter = new sap.ui.model.Filter("ID_FACTURA", sap.ui.model.FilterOperator.EQ, factura.ID_FACTURA);
                    filters.push(filter);
                    filter = new sap.ui.model.Filter("POS_FACTURA", sap.ui.model.FilterOperator.EQ, factura.POS_FACTURA);
                    filters.push(filter);
                    filter = new sap.ui.model.Filter("EM_RUC", sap.ui.model.FilterOperator.EQ, varRUC);
                    filters.push(filter);
                    filter = new sap.ui.model.Filter("US_RUC", sap.ui.model.FilterOperator.EQ, varUsuario);
                    filters.push(filter); */
                    //oModel.read("/T_FAC_POSs?$format=json", {
                    /*oModel.read("/" + this.varTableT_FAC_POS + "?$format=json", {
                        filters: filters,*/
                    /* $.ajax({
                        type: "GET",
                        url: this.varTableURL + "/" + this.varTableT_FAC_POS + "?$format=json&$filter=ID_FACTURA eq '" + factura.ID_FACTURA + "' and EM_RUC eq '" + varRUC + "' and US_RUC eq '" + varUsuario + "'",
                        success: function (response) {

                            var oModelJSON = new sap.ui.model.json.JSONModel(response.value);
                            var lenghtV = oModelJSON.getData().length;
                            myParam.setProperty("/clistItemsOrdenCompra", oModelJSON.getData());
                            var total = 0;
                            for (var i = 0; i < lenghtV; i++) {
                                total += parseFloat(oModelJSON.getData()[i].PRECIO_ING.toString().replace(',', ''), 10);
                            }
                            total = total.toFixed(2);
                            var subTotal = [];
                            var llaveSub = {};
                            llaveSub.total = total;
                            subTotal.push(llaveSub);
                            myParam.setProperty("/subTotal", subTotal);
                            oTableItem.getBinding("rows").refresh(true);
                            oTableSubTotal.getBinding("rows").refresh(true);

                            ///////////////////
                            // Obtener los datos del Item selecconados
                        }.bind(this),
                        error: function (oError) {
                            myParam.setProperty("/clistItemsOrdenCompra", []);
                            myParam.setProperty("/subTotal", []);
                            oTableItem.getBinding("rows").refresh(true);
                            oTableSubTotal.getBinding("rows").refresh(true);

                            MessageToast.show("No se pudo establecer conexión con la base de datos. Por favor, acceder nuevamente o contactese con el área de TI (0004)");

                        }.bind(this)
                    }); */

                }.bind(this)
            });

            oDialogSelectItems.open();
        },

        onAfterRendering: function (oEvent) {

            var oView = this.getView();
            var oModel = oView.getModel("myParam");
            oView.setModel(oModel);
            this.getView().setBusy(true);

            this.varGlobalContadorIniS = 0;
            this.varGlobalContadorIniE = 0;

            this.metTipoDeFechas();

            var o_ruc_pvr = oModel.getProperty("/usuarioLogin"); /* QUITAR PARA CLIENTE PRUEBA */
            //var o_ruc_pvr = "99999999999"; /* QUITAR PARA CLIENTE PRUEBA */
            var o_ruc_emp = oModel.getProperty("/usuarioRuc");
            console.log(o_ruc_pvr);
            console.log(o_ruc_emp);

            if (window.g_global_opc_pvr_emp === undefined || window.g_global_opc_pvr_emp === "" || window.g_global_opc_pvr_emp === null) {
                $.ajax({
                    type: "GET",
                    // async: false,
                    url: "/cpdb2/getUser.php",
                    headers: {
                        ContentType: 'application/json',
                        Accept: 'application/json',
                        cache: false,
                        'X-CSRF-Token': 'Fetch'
                    },
                    success: function (data, textStatus, request) {
                        var oView = this.getView();
                        var oModel = oView.getModel("myParam");
                        oView.setModel(oModel);

                        window.g_global_opc_pvr_emp = 1;

                        console.log(data);
                        oModel.setProperty("/listTblOdataUsuarioPrincipal", data);

                        console.log(oModel.getProperty("/listTblOdataUsuarioPrincipal"));
                        var oListTblOdataUsuarioPrincipal = data; /* QUITAR PARA CLIENTE PRUEBA */
                        //var oListTblOdataUsuarioPrincipal = "99999999999"; /* QUITAR PARA CLIENTE PRUEBA */
                        console.log(oListTblOdataUsuarioPrincipal);


                        var v_token = request.getResponseHeader('X-CSRF-Token');
                        console.log('v_token', v_token);
                        this.token = v_token;


                        // Tablas
                        this.varTableURL = oModel.getProperty("/listTablasOData/clistTablasODataURL");
                        this.varTableDocument = oModel.getProperty("/listTablasOData/clistTablasODataDocument");
                        this.varTableT_CEN = oModel.getProperty("/listTablasOData/clistTablasODataT_CEN");
                        this.varTableT_CON = oModel.getProperty("/listTablasOData/clistTablasODataT_CON");
                        this.varTableT_CON_DET = oModel.getProperty("/listTablasOData/clistTablasODataT_CON_DET");
                        this.varTableT_CRONOGRAMA = oModel.getProperty("/listTablasOData/clistTablasODataT_CRONOGRAMA");
                        this.varTableT_CTR_DET = oModel.getProperty("/listTablasOData/clistTablasODataT_CTR_DET");
                        this.varTableT_DOC = oModel.getProperty("/listTablasOData/clistTablasODataT_DOC");
                        this.varTableT_EMP = oModel.getProperty("/listTablasOData/clistTablasODataT_EMP");
                        this.varTableT_FAC = oModel.getProperty("/listTablasOData/clistTablasODataT_FAC");
                        this.varTableT_FAC_DET = oModel.getProperty("/listTablasOData/clistTablasODataT_FAC_DET");
                        this.varTableT_FAC_POS = oModel.getProperty("/listTablasOData/clistTablasODataT_FAC_POS");
                        this.varTableT_OC = oModel.getProperty("/listTablasOData/clistTablasODataT_OC");
                        this.varTableT_OC_DET = oModel.getProperty("/listTablasOData/clistTablasODataT_OC_DET");
                        this.varTableT_TIP_CAR = oModel.getProperty("/listTablasOData/clistTablasODataT_TIP_CAR");
                        this.varTableT_USER = oModel.getProperty("/listTablasOData/clistTablasODataT_USER");
                        this.varTableT_USUARIO_EMP = oModel.getProperty("/listTablasOData/clistTablasODataT_USUARIO_EMP");
                        this.varTableT_USUARIO_PRO = oModel.getProperty("/listTablasOData/clistTablasODataT_USUARIO_PRO");
                        this.varTableT_USUARIO_LOGIN = oModel.getProperty("/listTablasOData/clistTablasODataT_USUARIO_LOGIN");
                        this.varTableT_MAT_DETRACCION = oModel.getProperty("/listTablasOData/clistTablasODataT_MAT_DETRACCION"); //I@MM-01/03/2022-Ticket-2022-581
                        this.varTableT_SERV_DETRACCION = oModel.getProperty("/listTablasOData/clistTablasODataT_SERV_DETRACCION"); //I@MM-01/03/2022-Ticket-2022-581

                        if (oModel.getProperty("/listUsuPrincipal/cUsuPrincipal")) {
                            oModel.setProperty("/usuarioLogin", oListTblOdataUsuarioPrincipal);
                            oModel.setProperty("/usuarioLogin3", oListTblOdataUsuarioPrincipal);
                            //this.oGlobalUsuarioAlternativo = oListTblOdataUsuarioPrincipal;
                            oModel.setProperty("/usuarioLoginAlternativo", oListTblOdataUsuarioPrincipal);
                            oModel.setProperty("/listUsuPrincipal/cUsuPrincipal", false);
                        }


                        var oModel = this.getView().getModel("myParam");

                        console.log(oModel.getProperty("/usuarioLogin"));
                        //this.getItemVisibles();

                        this.getDataRucEmpresa();
                        this.getView().setBusy(false);

                    }.bind(this),
                    error: function (XMLHttpRequest, textStatus, errorThrown) {
                        console.log("Status: " + textStatus);
                        console.log("Error: " + errorThrown);
                        MessageToast.show("Su tiempo de conexión ha caducado, por favor actualice la página");
                        this.getView().setBusy(false);

                    }.bind(this)
                });
            } else {

                var oView = this.getView();
                var oModel = oView.getModel("myParam");
                oView.setModel(oModel);

                var oListTblOdataUsuarioPrincipal = o_ruc_pvr;
                console.log(oListTblOdataUsuarioPrincipal);

                // Tablas
                this.varTableURL = oModel.getProperty("/listTablasOData/clistTablasODataURL");
                this.varTableDocument = oModel.getProperty("/listTablasOData/clistTablasODataDocument");
                this.varTableT_CEN = oModel.getProperty("/listTablasOData/clistTablasODataT_CEN");
                this.varTableT_CON = oModel.getProperty("/listTablasOData/clistTablasODataT_CON");
                this.varTableT_CON_DET = oModel.getProperty("/listTablasOData/clistTablasODataT_CON_DET");
                this.varTableT_CRONOGRAMA = oModel.getProperty("/listTablasOData/clistTablasODataT_CRONOGRAMA");
                this.varTableT_CTR_DET = oModel.getProperty("/listTablasOData/clistTablasODataT_CTR_DET");
                this.varTableT_DOC = oModel.getProperty("/listTablasOData/clistTablasODataT_DOC");
                this.varTableT_EMP = oModel.getProperty("/listTablasOData/clistTablasODataT_EMP");
                this.varTableT_FAC = oModel.getProperty("/listTablasOData/clistTablasODataT_FAC");
                this.varTableT_FAC_DET = oModel.getProperty("/listTablasOData/clistTablasODataT_FAC_DET");
                this.varTableT_FAC_POS = oModel.getProperty("/listTablasOData/clistTablasODataT_FAC_POS");
                this.varTableT_OC = oModel.getProperty("/listTablasOData/clistTablasODataT_OC");
                this.varTableT_OC_DET = oModel.getProperty("/listTablasOData/clistTablasODataT_OC_DET");
                this.varTableT_TIP_CAR = oModel.getProperty("/listTablasOData/clistTablasODataT_TIP_CAR");
                this.varTableT_USER = oModel.getProperty("/listTablasOData/clistTablasODataT_USER");
                this.varTableT_USUARIO_EMP = oModel.getProperty("/listTablasOData/clistTablasODataT_USUARIO_EMP");
                this.varTableT_USUARIO_PRO = oModel.getProperty("/listTablasOData/clistTablasODataT_USUARIO_PRO");
                this.varTableT_USUARIO_LOGIN = oModel.getProperty("/listTablasOData/clistTablasODataT_USUARIO_LOGIN");
                this.varTableT_MAT_DETRACCION = oModel.getProperty("/listTablasOData/clistTablasODataT_MAT_DETRACCION"); //I@MM-01/03/2022-Ticket-2022-581
                this.varTableT_SERV_DETRACCION = oModel.getProperty("/listTablasOData/clistTablasODataT_SERV_DETRACCION"); //I@MM-01/03/2022-Ticket-2022-581

                if (oModel.getProperty("/listUsuPrincipal/cUsuPrincipal")) {
                    oModel.setProperty("/usuarioLogin", oListTblOdataUsuarioPrincipal);
                    oModel.setProperty("/usuarioLogin3", oListTblOdataUsuarioPrincipal);
                    oModel.setProperty("/usuarioLoginAlternativo", oListTblOdataUsuarioPrincipal);
                    oModel.setProperty("/listUsuPrincipal/cUsuPrincipal", false);
                }


                var oModel = this.getView().getModel("myParam");

                console.log(oModel.getProperty("/usuarioLogin"));

                this.getDataRucEmpresa2(o_ruc_emp);
                this.getView().setBusy(false);
            }
        },

        onBeforeRendering: function (oEvent) {

            var oView = this.getView();
            var oModel = oView.getModel("myParam");

            var o_ruc_pvr = oModel.getProperty("/usuarioLogin");
            console.log(o_ruc_pvr);

            if (window.g_global_opc_pvr_emp === undefined || window.g_global_opc_pvr_emp === "" || window.g_global_opc_pvr_emp === null) {
                console.log('onbeforerendering');
                var oModel = this.getView().getModel("myParam");
                let indicadorMaestro = oModel.getProperty("/indicadorBuscarMaestro");
                if (!indicadorMaestro) {
                    $.ajax({
                        type: "GET",
                        async: false,
                        url: "/cpdb2/getUser.php",
                        headers: {
                            ContentType: 'application/json',
                            Accept: 'application/json',
                            cache: false,
                            'X-CSRF-Token': 'Fetch'
                        },
                        success: function (result, textStatus, request) {

                            console.log('result onBeforeRendering'); console.log(result);
                            var v_token = request.getResponseHeader('X-CSRF-Token');
                            console.log('v_token', v_token);
                            this.token = v_token;


                            oModel.setProperty("/token", v_token);
                            oModel.setProperty("/usuario", result);
                            oModel.setProperty("/usuarioLogin", result);

                            // if(result.value[0].email=="pmsap@corpmontana.com" || result.value[0].email=="P000002") { 
                            //     oModel.setProperty("/mandante","110");
                            // }
                            // else {
                            //    oModel.setProperty("/mandante","120");
                            // }
                            var oModel = this.getView().getModel("myParam");
                            this.token = oModel.getProperty("/token");
                            console.log("this.token");
                            console.log(this.token);

                        }.bind(this),
                        error: function (error) {
                            console.log(error);
                            console.log("Seteando mandante por defecto");
                            //oModel.setProperty("/mandante","110");
                            oModel.setProperty("/token", "E");
                            oModel.setProperty("/usuario", "E");
                        }.bind(this),
                    });
                }
            } else {
                oModel.setProperty("/usuario", o_ruc_pvr);
                oModel.setProperty("/usuarioLogin", o_ruc_pvr);
            }
        },

        documentoValor: function (valor) {

            if (valor !== "" && valor !== null && valor !== undefined) {
                return valor;
            } else {
                return "---";
            }
        },
        fechaValor: function (fecha) {

            if (fecha !== "" && fecha !== null && fecha !== undefined) {
                return fecha;
            } else {
                return "--/--/----";
            }
        },
        horaValor: function (hora) {
            if (hora !== "" && hora !== null && hora !== undefined) {
                return hora;
            } else {
                return "--:--:--";
            }
        },
        documentoAsignado: function (doc) {

            if (doc !== "" && doc !== null && doc !== undefined) {
                return doc;
            } else {
                return "--Sin adjuntar--";
            }
        },
        tipoFormato: function (tipo) {

            if (tipo !== "" && tipo !== null && tipo !== undefined) {
                if (tipo === "Obligatorio") {
                    return "Error";
                } else {
                    return "Warning";
                }
            } else {
                return "None";
            }
        },
        estadoFormato: function (estado) {

            if (estado !== "" && estado !== null && estado !== undefined) {
                if (estado === "No Cargado") {
                    return "Error";
                } else {
                    return "Success";
                }
            } else {
                return "None";
            }
        },
        documentoFormato: function (formato) {

            if (formato !== "" && formato !== null && formato !== undefined) {
                if (formato.includes("doc")) {
                    return "sap-icon://doc-attachment";
                } else if (formato.includes("png") || formato.includes("ppm") || formato.includes("pgm") || formato.includes("pbm") || formato.includes(
                    "pnm") || formato.includes("jp") || formato.includes("PNG") || formato.includes("PPM") || formato.includes("PGM") || formato.includes("PBM") || formato.includes(
                        "PNM") || formato.includes("JP")) {
                    return "sap-icon://picture";
                } else if (formato.includes("pdf") || formato.includes("PDF")) {
                    return "sap-icon://pdf-attachment";
                } else if (formato.includes("xls") || formato.includes("csv") || formato.includes("XLS") || formato.includes("CSV")) {
                    return "sap-icon://excel-attachment";
                } else if (formato.includes("xml") || formato.includes("XML")) {
                    return "sap-icon://document-text";
                } else {
                    return "sap-icon://document";
                }
            } else {
                return "sap-icon://document";
            }
        },
        convertirDecimal: function (valor) {

            var oNumberFormat = sap.ui.core.format.NumberFormat.getFloatInstance({
                maxFractionDigits: 2,
                groupingEnabled: true,
                groupingSeparator: ".",
                decimalSeparator: ","
            });

            return oNumberFormat.format(valor);
        },
        formatoCalculoDisponible: function (valor1, valor2, valor3) {
            if (valor1 === "" || valor1 === null || valor1 === undefined) {
                valor1 = "0";
            }
            if (valor2 === "" || valor2 === null || valor2 === undefined) {
                valor2 = "0";
            }
            if (valor3 === "" || valor3 === null || valor3 === undefined) {
                valor3 = "0";
            }
            valor1 = parseInt(valor1);
            valor2 = parseInt(valor2);
            valor3 = parseInt(valor3.toString());
            var calculo = valor1 - valor2 - valor3;
            return calculo.toString();
        },
        formatAvailableToObjectText: function (bAvailable) {

            if (bAvailable === "PENDIENTE") {
                return "PENDIENTE";
            } else if (bAvailable === "ACEPTADO") {
                return "FACTURADO";
            } else if (bAvailable === "ENTREGADO") {
                return "ENTREGADO";
            } else if (bAvailable === "FACTURADO") {
                return "FINALIZADO";
            } else {
                return bAvailable;
            }

        },
        formatAvailableToObjectState: function (bAvailable) {

            if (bAvailable === "PENDIENTE") {
                return "Error";
            } else if (bAvailable === "ACEPTADO") {
                return "Success";
            } else if (bAvailable === "ENTREGADO") {
                return "Warning";
            } else if (bAvailable === "FACTURADO") {
                return "Information";
            } else if (bAvailable === "Facturado") {
                return "Information";
            } else if (bAvailable === "Pendiente") {
                return "Error";
            } else if (bAvailable === "Entregado") {
                return "Warning";
            } else {
                return "None";
            }

        },
        btnRegresarMenu: function () {
            //	this.getView().byId("idTableItemFacturas").removeSelections(true);
            this.getRouter().navTo("Vista_Menu_Principal");
            this.getView().byId("idErrores").setVisible(false);
            this.getView().byId("idEliminar").setVisible(false);
            this.getView().byId("idListMaster1").removeSelections(true);
        },

        fun_obtener_ruc_empresa: function (s_centro) { //MM-AJUSTES-20250603

            var oModel = this.getView().getModel("myParam");
            let o_odata = oModel.getProperty("/listaEmpresasRUC");

            let o_respuesta = "";
            o_odata.forEach(reg => {
                if (reg.sociedad === s_centro) {
                    o_respuesta = reg.codigo;
                }
            });

            return o_respuesta;
        },

        clicItemFactura: function (oEvent) {

            var oThis = this;
            this.getView().byId("detailF").setBusy(true);
            var oModel = oThis.getView().getModel("myParam");
            var itemSeleccionado = oEvent.getSource().getSelectedItem();
            var factura = itemSeleccionado.getBindingContext("myParam").getObject();
            var oModel2 = oThis.getView().getModel("myParam");
            var varUsuario = oModel2.getProperty("/usuarioLogin");
            var varRUC = oModel2.getProperty("/usuarioRuc");
            oModel.setProperty("/listConsultaResumenFactura", factura);
            if (factura.TIPO_CARGA !== "" && factura.TIPO_CARGA !== null && factura.TIPO_CARGA !== undefined) {
                if (factura.TIPO_CARGA === "M") {
                    this.getView().byId("idDetalleItem").setVisible(false);
                } else {
                    this.getView().byId("idDetalleItem").setVisible(false);
                }

            } else {
                this.getView().byId("idDetalleItem").setVisible(false);
            }

            //var url = "/odatabnv/odata2.svc/";
            var url = "" + this.varTableURL + "/";
            var oModelOData = new sap.ui.model.odata.v2.ODataModel(url, true);

            //Total sin IGV
            var calculo = parseFloat(factura.TOTAL_IMP) - parseFloat(factura.TOTAL_IGV);
            calculo = calculo.toFixed(2);
            this.getView().byId("idTotalSinIgv").setText(calculo);

            // Mostrar JSON
            var filters = [];
            var filter;
            filter = new sap.ui.model.Filter("ID_FACTURA", sap.ui.model.FilterOperator.EQ, factura.ID_FACTURA);
            filters.push(filter);
            filter = new sap.ui.model.Filter("EM_RUC", sap.ui.model.FilterOperator.EQ, varRUC);
            filters.push(filter);
            filter = new sap.ui.model.Filter("US_RUC", sap.ui.model.FilterOperator.EQ, varUsuario);
            filters.push(filter);

            // PARAMETRO SOLO PARA ADMIN
            let o_tipo_de_usuario = oModel.getProperty("/listTipoDeUsuario");
            let o_param_tipo_de_usuario = o_tipo_de_usuario === "GADM" ? "&USR=" + oModel.getProperty("/usuarioLoginID") : "";

            $.ajax({
                type: "GET",
                cache: false,
                url: "/cpdb2/getRegDet.php?SOC=" + oModel.getProperty("/usuarioSociedad") + "&DOC=" + factura.ID_DOC + o_param_tipo_de_usuario,
                success: function (response) {
                    const data_cab = JSON.parse(response).T_DOC;
                    const data_det = JSON.parse(response).T_DOC_DET;
                    console.log(data_cab)
                    console.log(data_det)

                    let o_vector = [];
                    let o_llave = {};
                    data_det.forEach(reg => {
                        o_llave = {};
                        o_llave.CANTIDAD = reg.CANTIDAD;
                        o_llave.CODIGO = reg.COD_ITEM,
                            o_llave.DESCRIPCION = reg.DESC_ITEM;
                        o_llave.EM_RUC = data_cab[0].NIF_EM;
                        o_llave.ID_FACTURA = data_cab[0].REF_DOC.substring(3, data_cab[0].REF_DOC.length);
                        o_llave.POS_FACTURA = reg.POS_DOC;
                        o_llave.PRECIO_NETO = reg.VV_ITEM;
                        o_llave.PRE_UNI = reg.PU_ITEM;
                        o_llave.PRE_VENTA = reg.VV_ITEM_INCTAX;
                        o_llave.UND_MED = reg.UND_MED;
                        o_llave.US_RUC = data_cab[0].NIF_EMP_USR;
                        o_llave.TIPO_DOC = data_cab[0].TIPO_DOC;
                        o_vector.push(o_llave);
                    });
                    console.log(o_vector);

                    oModel.setProperty("/listItemFacturas", o_vector);
                    oModel.setProperty("/listItemFacturasLenght", o_vector.length);
                    this.getView().byId("idTableItemFacturas").getBinding("rows").refresh(true);

                }.bind(this),
                error: function (oError) {
                    console.log(oError)
                    oModel.setProperty("/listItemFacturas", []);
                    oModel.setProperty("/listItemFacturasLenght", 0);
                    this.getView().byId("idTableItemFacturas").getBinding("rows").refresh(true);

                    MessageToast.show("No se pudo establecer conexión con la base de datos. Por favor, acceder nuevamente o contactese con el área de TI (0005)");
                }.bind(this)
            });

            $.ajax({
                type: "GET",
                cache: false,
                url: "/cpdb2/getIng.php?SOC=" + oModel.getProperty("/usuarioSociedad") + "&EST=X" + "&REF_DOC=" + factura.TIPO_DOC + "-" + factura.ID_FACTURA + o_param_tipo_de_usuario,
                success: function (response) {
                    const data = JSON.parse(response).T_ING_DET;
                    console.log(data)

                    let o_vector = [];
                    let o_llave = {};
                    data.forEach(reg => {
                        o_llave = {};
                        o_llave.CANTIDAD = reg.CANT_ITEM;
                        o_llave.CODIGO = reg.COD_ITEM;
                        o_llave.DESCRIPCION = reg.DESC_ITEM;
                        o_llave.DE_DOC_MATERIAL = "";
                        o_llave.DE_HOJA_ENTRADA = "";
                        o_llave.DE_POSICION = reg.OC_ING_POS;
                        o_llave.DE_POS_DOC_MATERIAL = reg.POS_ING;
                        o_llave.EM_RUC = this.fun_obtener_ruc_empresa(reg.SOCIEDAD)
                        o_llave.FEC_VALE = reg.FEC_ING;
                        o_llave.GUIA_REMISION = "";
                        o_llave.ID_FACTURA = reg.REF_DOC.substring(3, reg.REF_DOC.length);
                        o_llave.OC_NUMERO_ORDEN = reg.OC_ING;
                        o_llave.POS_FACTURA = "";
                        o_llave.PRECIO_ING = reg.IMP_ITEM;
                        o_llave.PRE_UNI = "";
                        o_llave.PRE_VENTA = "";
                        o_llave.UND_MED = reg.MON_ITEM;
                        o_llave.US_RUC = reg.NIF_EMP_USR;
                        o_llave.VALE = "";
                        o_llave.VALE_NUM = "";
                        o_vector.push(o_llave);
                    });
                    console.log(o_vector);
                    oModel.setProperty("/listItemFacturaPosicion", o_vector);

                }.bind(this),
                error: function (oError) {
                    console.log(oError);
                    oModel.setProperty("/listItemFacturaPosicion", []);
                    MessageToast.show("No se pudo establecer conexión con la base de datos. Por favor, acceder nuevamente o contactese con el área de TI (0006)");
                }.bind(this)
            });

            $.ajax({
                type: "GET",
                cache: false,
                url: "/cpdb2/getIngAdj.php?SOC=" + oModel.getProperty("/usuarioSociedad") + "&Nif=" + varUsuario + "&Doc=" + factura.TIPO_DOC + "-" + factura.ID_FACTURA + o_param_tipo_de_usuario,
                success: function (response) {
                    const data = JSON.parse(response).T_ADJ;
                    console.log(data)

                    let o_vector = [];
                    let o_llave = {};
                    data.forEach(reg => {
                        o_llave = {};
                        o_llave.EM_RUC = oModel.getProperty("/usuarioSociedad");
                        o_llave.FECHA_ADJ = "";
                        o_llave.FECHA_DOC = "";
                        o_llave.FORMATO = reg.DESC_ADJ.split('.').pop();
                        o_llave.HORA_ADJ = "";
                        o_llave.HORA_DOC = "";
                        o_llave.ID_FACTURA = reg.ID_DOC_ADJ.substring(3, reg.ID_DOC_ADJ.length);
                        o_llave.NOMBRE_DOC = reg.DESC_ADJ;
                        o_llave.POS_DOCUMENTO = reg.ID_ADJ;
                        o_llave.TAMANO = "";
                        o_llave.USUARIO = "";
                        o_llave.US_RUC = reg.NIF_EMP_USR;
                        o_llave.B64_ADJ = reg.B64_ADJ;
                        o_vector.push(o_llave);
                    });
                    console.log(o_vector);

                    var lenghtV = o_vector.length;
                    if (lenghtV === 0) {
                        this.getView().byId("idLayoutDoc").setVisible(false);
                        this.getView().byId("idToolbarNotFound").setVisible(true);
                    } else {
                        this.getView().byId("idLayoutDoc").setVisible(true);
                        this.getView().byId("idToolbarNotFound").setVisible(false);
                    }
                    oModel.setProperty("/listDocAdjuntarFac", o_vector);
                    oModel.setProperty("/listDocAdjuntarFacLenght", lenghtV);
                    this.getView().byId("detailF").setBusy(false);
                    this.getView().byId("idListDocumentos").getBinding("items").refresh(true);

                }.bind(this),
                error: function (oError) {
                    console.log(oError)
                    oModel.setProperty("/listDocAdjuntarFac", []);
                    oModel.setProperty("/listDocAdjuntarFacLenght", 0);
                    this.getView().byId("detailF").setBusy(false);
                    this.getView().byId("idListDocumentos").getBinding("items").refresh(true);

                    MessageToast.show("No se pudo establecer conexión con la base de datos. Por favor, acceder nuevamente o contactese con el área de TI (0007)");
                }.bind(this)
            });

            this.getView().byId("idErrores").setVisible(false);
            this.getView().byId("idEliminar").setVisible(false); //AJUSTE 20250916
            this.getView().byId("ohFac").setVisible(true);
            this.getView().byId("idTabBarFac").setVisible(true);

            ///////////////////////////////////////////////
            var varEvaluarFecRegistro = factura.ESTADO;
            if (varEvaluarFecRegistro === "E") {
                this.funDialogFechaDeRegistro();
            } else if (varEvaluarFecRegistro === "A") {
                this.funDialogFechaDeRegistroDELETE();
            }
        },

        funDialogFechaDeRegistro: function () {

            var dialog2 = new sap.m.Dialog({
                title: 'Mensaje de Error',
                type: 'Message',
                state: 'Error',
                icon: "sap-icon://attachment",
                content: new sap.m.Text({
                    text: "La factura no fue cargada correctamente, por favor eliminar y volverla a cargar."
                }),
                beginButton: new sap.m.Button({
                    text: 'Aceptar',
                    icon: "sap-icon://accept",
                    type: "Reject",
                    press: function () {
                        dialog2.close();
                    }
                }),
                afterClose: function () {
                    dialog2.destroy();
                }
            });
            dialog2.open();
        },
        funDialogFechaDeRegistroDELETE: function () {

            var dialog2 = new sap.m.Dialog({
                title: 'Mensaje de Error',
                type: 'Message',
                state: 'Error',
                icon: "sap-icon://attachment",
                content: new sap.m.Text({
                    text: "La factura no fue eliminada correctamente, por favor eliminar y volverla a cargar."
                }),
                beginButton: new sap.m.Button({
                    text: 'Aceptar',
                    icon: "sap-icon://accept",
                    type: "Reject",
                    press: function () {
                        dialog2.close();
                    }
                }),
                afterClose: function () {
                    dialog2.destroy();
                }
            });
            dialog2.open();
        },

        fun_separar_fecha_hora: function (s_fecha_hora) {

            var varNumFactura = s_fecha_hora;
            var varProductstxt = "";
            var vectorProductstxt = [];
            var llaveProductstxt = {};
            for (var k = 0; k < varNumFactura.length; k++) {
                if (varNumFactura.substring(k, k + 1) !== " ") {
                    varProductstxt = varProductstxt + varNumFactura.substring(k, k + 1);
                }
                if (varNumFactura.substring(k, k + 1) === " " || k === varNumFactura.length - 1) {
                    llaveProductstxt = {};
                    llaveProductstxt.Dato = varProductstxt;
                    vectorProductstxt.push(llaveProductstxt);
                    varProductstxt = "";
                }
            }

            return vectorProductstxt;
        },

        inicioListaFacturas: function () {

            this.getView().byId("master1").setBusy(true);

            //var url = "/odatabnv/odata2.svc/";
            var url = "" + this.varTableURL + "/";
            var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
            var matrix = [];
            var sorters = [];
            var factura = {};
            var sorter;
            var oThis = this;
            var oModel2 = oThis.getView().getModel("myParam");
            var varUsuario = oModel2.getProperty("/usuarioLogin");
            var varRUC = oModel2.getProperty("/usuarioRuc");
            var filterOrdenCompra = [];
            var filter;
            filter = new sap.ui.model.Filter("US_RUC", sap.ui.model.FilterOperator.EQ, varUsuario);
            filterOrdenCompra.push(filter);
            filter = new sap.ui.model.Filter("EM_RUC", sap.ui.model.FilterOperator.EQ, varRUC);
            filterOrdenCompra.push(filter);
            sorter = new sap.ui.model.Sorter("FC_FEC_REGISTRO", true);
            sorters.push(sorter);
            // Mostrar JSON
            //oModel.read("/T_FACs?$format=json", {
            /*oModel.read("/" + this.varTableT_FAC + "?$format=json", {
                filters: filterOrdenCompra,*/

            // PARAMETRO SOLO PARA ADMIN
            let o_tipo_de_usuario = oModel2.getProperty("/listTipoDeUsuario");
            let o_param_tipo_de_usuario = o_tipo_de_usuario === "GADM" ? "&USR=" + oModel2.getProperty("/usuarioLoginID") : "";

            var oModelM = this.getView().getModel("myParam");
            $.ajax({ //MM-AJUSTES-20250603
                type: "GET",
                cache: false,
                url: "/cpdb2/getReg.php?SOC=" + oModelM.getProperty("/usuarioSociedad") + o_param_tipo_de_usuario,
                success: function (response) {
                    const data = JSON.parse(response).T_DOC;
                    console.log(data);

                    let o_vector = [];
                    let o_llave = {};
                    data.forEach(reg => {
                        if (reg.REF_DOC.substring(3, reg.REF_DOC.length) === oModel2.getProperty("/g_factura")) {
                            o_llave = {};
                            o_llave.ID_DOC = reg.ID_DOC;
                            o_llave.EM_RUC = reg.NIF_EM;
                            o_llave.ESTADO = reg.EST_DOC;
                            o_llave.FC_FEC_EMISION = this.fun_separar_fecha_hora(reg.FEC_EMISION)[0].Dato;
                            o_llave.FC_FEC_REGISTRO = this.fun_separar_fecha_hora(reg.FEC_CREA)[0].Dato;
                            o_llave.FC_HORA_REGISTRO = this.fun_separar_fecha_hora(reg.FEC_CREA)[1].Dato;
                            o_llave.FC_USER_REGISTRO = reg.NIF_EMP_USR;
                            o_llave.FEC_JOB = reg.ERP_FEC_BASE === null ? "" : reg.ERP_FEC_BASE;
                            o_llave.FEC_PAGO = reg.ERP_FEC_PAGO === null ? "" : reg.ERP_FEC_PAGO;
                            o_llave.FEC_VENCIMIENTO = reg.FEC_VENCIMIENTO;
                            o_llave.ID_FACTURA = reg.REF_DOC.substring(3, reg.REF_DOC.length);
                            o_llave.MONEDA = reg.MONEDA;
                            o_llave.NOM_COMERCIAL = reg.NAME_EMP_USR;
                            o_llave.NOM_DEM_RAZ = reg.REGNAME_EMP_USER;
                            o_llave.NOM_DEM_RAZ_ADQ = reg.REGNAME;
                            o_llave.RUC_ADQ = reg.NIF_EM;
                            o_llave.TASA_IGV = parseInt(reg.POR_TAX1).toString() + "%";
                            o_llave.TIPO_CARGA = reg.TIPO_DOC_ING;
                            o_llave.TIPO_DOC = reg.TIPO_DOC;
                            let o_total_desc = parseFloat(reg.TOTAL) - parseFloat(reg.TOTAL_TAX1);
                            o_llave.TOTAL_DESC = "";
                            o_llave.TOTAL_IGV = reg.TOTAL_TAX1;
                            o_llave.TOTAL_IMP = reg.TOTAL;
                            o_llave.UBL = reg.UBL;
                            o_llave.US_RUC = reg.NIF_EMP_USR;
                            o_vector.push(o_llave);
                        }
                    });
                    console.log(o_vector);

                    oModel2.setProperty("/listFactura", o_vector);
                    this.getView().byId("idTituloOrden").setText("Facturas (" + o_vector.length + ")");
                    //oThis.getView().byId("idListMaster2").getBinding("items").refresh(true);
                    this.getView().byId("master1").setBusy(false);
                }.bind(this),
                error: function (oError) {
                    oModel2.setProperty("/listFactura", []);
                    this.getView().byId("idTituloOrden").setText("Facturas (0)");
                    this.getView().byId("master1").setBusy(false);
                    MessageToast.show("No se pudo establecer conexión con la base de datos. Por favor, acceder nuevamente o contactese con el área de TI (001)");
                }.bind(this)
            });

            /* var oThis = this;
            var oModel9 = oThis.getView().getModel("myParam");
            this.oGlobalStop10 = "S";
            this.oGlobalIteracion0 = "0";
            oModel9.setProperty("/oListaVectorCabeceraDetalle", []);
            this.oEntrar = "N";
            while (this.oGlobalStop10 === "S") {
                $.ajax({
                    type: "GET",
                    async: false,
                    url: this.varTableURL + "/" + this.varTableT_FAC + "?$format=json&$skiptoken=" + this.oGlobalIteracion0 + "&$filter=US_RUC eq '" + varUsuario + "' and EM_RUC eq '" + varRUC + "'",
                    //sorters: sorters,
                    success: function (response) {

                        var oDataHana = response.value;

                        console.log(oDataHana.length);
                        if (oDataHana.length !== 0) {

                            var oMatriz = oModel9.getProperty("/oListaVectorCabeceraDetalle");
                            var oVector = {};
                            if (oDataHana.length !== 0) {
                                for (var i = 0; i < oDataHana.length; i++) {
                                    oVector = {};
                                    oVector = oDataHana[i];
                                    oMatriz.push(oVector);
                                }
                                oModel9.setProperty("/oListaVectorCabeceraDetalle", oMatriz);
                            } else {
                                oModel9.setProperty("/oListaVectorCabeceraDetalle", []);
                            }
                            console.log(oModel9.getProperty("/oListaVectorCabeceraDetalle"));

                            var oParametro10 = parseInt(this.oGlobalIteracion0, 10);
                            oParametro10 = oParametro10 + 1000;
                            this.oGlobalIteracion0 = oParametro10.toString();
                            console.log(this.oGlobalIteracion0);
                            this.oGlobalStop10 = "S";
                        } else {
                            this.oGlobalStop10 = "N";
                            this.oEntrar = "S";
                        }

                        if (this.oEntrar === "S") {
                            var oVectorCabeceraDetalle = oModel9.getProperty("/oListaVectorCabeceraDetalle");
                            var oModelJSON = new sap.ui.model.json.JSONModel(oVectorCabeceraDetalle);

                            var lenghtV = oModelJSON.getData().length;

                            for (var i = 0; i < lenghtV; i++) {
                                factura = {};
                                factura.EM_RUC = oModelJSON.getData()[i].EM_RUC;
                                factura.US_RUC = oModelJSON.getData()[i].US_RUC;
                                factura.ID_FACTURA = oModelJSON.getData()[i].ID_FACTURA;
                                factura.UBL = oModelJSON.getData()[i].UBL;
                                factura.FC_FEC_EMISION = oModelJSON.getData()[i].FC_FEC_EMISION;
                                factura.NOM_DEM_RAZ = oModelJSON.getData()[i].NOM_DEM_RAZ;
                                factura.NOM_COMERCIAL = oModelJSON.getData()[i].NOM_COMERCIAL;
                                factura.TIPO_DOC = oModelJSON.getData()[i].TIPO_DOC;
                                factura.RUC_ADQ = oModelJSON.getData()[i].RUC_ADQ;
                                factura.NOM_DEM_RAZ_ADQ = oModelJSON.getData()[i].NOM_DEM_RAZ_ADQ;
                                factura.MONEDA = oModelJSON.getData()[i].MONEDA;
                                factura.TASA_IGV = oModelJSON.getData()[i].TASA_IGV;
                                factura.TOTAL_DESC = oModelJSON.getData()[i].TOTAL_DESC;
                                factura.TOTAL_IGV = oModelJSON.getData()[i].TOTAL_IGV;
                                factura.TOTAL_IMP = oModelJSON.getData()[i].TOTAL_IMP;
                                factura.TIPO_CARGA = oModelJSON.getData()[i].TIPO_CARGA;
                                factura.FC_FEC_REGISTRO = oModelJSON.getData()[i].FC_FEC_REGISTRO;
                                factura.FC_HORA_REGISTRO = oModelJSON.getData()[i].FC_HORA_REGISTRO;
                                factura.FC_USER_REGISTRO = oModelJSON.getData()[i].FC_USER_REGISTRO;
                                factura.FEC_JOB = oModelJSON.getData()[i].FEC_JOB;
                                factura.ESTADO = oModelJSON.getData()[i].ESTADO;
                                factura.FEC_VENCIMIENTO = oModelJSON.getData()[i].FEC_VENCIMIENTO;
                                factura.FEC_PAGO = oModelJSON.getData()[i].FEC_PAGO;
                                matrix.push(factura);
                            }

                            oModel2.setProperty("/listFactura", matrix);
                            this.getView().byId("idTituloOrden").setText("Facturas (" + lenghtV + ")");
                            //oThis.getView().byId("idListMaster2").getBinding("items").refresh(true);
                            this.getView().byId("master1").setBusy(false);
                        }
                    }.bind(this),
                    error: function (oError) {
                        console.log(oError);
                        this.oGlobalStop10 = "N";
                        oModel2.setProperty("/listFactura", []);
                        this.getView().byId("idTituloOrden").setText("Facturas (0)");
                        this.getView().byId("master1").setBusy(false);

                        MessageToast.show("No se pudo establecer conexión con la base de datos. Por favor, acceder nuevamente o contactese con el área de TI (0008)");

                    }.bind(this)
                });
            } */
        },
        formatTipoCarga: function (est) {
            if (est !== "" && est !== null && est !== undefined) {
                if (est === "N") {
                    return "Consignación";
                } else if (est === "C") {
                    return "Contratista";
                } else if (est === "V") {
                    return "Nota de crédito";
                } else if (est === "M") {
                    return "Material";
                } else if (est === "S") {
                    return "Servicios";
                } else if (est === "O") {
                    return "Miscelaneos";
                } else if (est === "D") {
                    return "Nota de Cred. con pedido";
                }
            } else {
                return "Sin Asignar";
            }
        },
        formatTipoEStado: function (est) {

            if (est !== "" && est !== null && est !== undefined) {
                if (est === "P") {
                    return "Pre-registrado";
                } else if (est === "C") {
                    return "Contabilizado";
                } else if (est === "O") {
                    return "Observado";
                } else if (est === "R") {
                    return "Registrado";
                } else if (est === "E") {
                    return "Error de registro";
                } else if (est === "G") {
                    return "Pagado";
                } else if (est === "A") {//GM26102021
                    return "Por anular";
                }
            } else {
                return "Sin Asignar";
            }
        },
        formatTipoEStadoColor: function (est) {

            if (est !== "" && est !== null && est !== undefined) {
                if (est === "P") {
                    return "Information";
                } else if (est === "C") {
                    return "Information";
                } else if (est === "E") {
                    return "Error";
                } else if (est === "O") {
                    return "Error";
                }
            } else {
                return "Information";
            }
        },
        formatTipoCargaVisible: function (est) {
            if (est !== "" && est !== null && est !== undefined) {
                return true;
            } else {
                return false;
            }
        },
        btnErrores: function () {

            var oThis = this;
            var oView = oThis.getView();
            var oModel = oView.getModel("myParam");
            var myParam = this.getView().getModel("myParam");

            var oMessageTemplate = new sap.m.MessageItem({
                type: "{myParam>clistErroresTipo}",
                title: "{myParam>clistErroresTitulo}",
                //subtitle: "{path: 'myParam>clistErroresSubTitulo',formatter: '.formatText'}",
                subtitle: "{myParam>clistErroresSubTitulo}"
            });

            var oMessageView = new sap.m.MessageView({
                showDetailsPageHeader: false,
                items: {
                    path: "myParam>/listErrores",
                    template: oMessageTemplate
                }
            });

            //oMessageView.setModel(oModel);
            var dialogError = new sap.m.Dialog({
                title: "Lista de mensajes",
                resizable: true,
                draggable: true,
                content: oMessageView,
                state: 'Information',
                icon: "sap-icon://batch-payments",
                beginButton: new sap.m.Button({
                    press: function () {
                        dialogError.close();
                    }.bind(this),
                    text: "Cerrar"
                }),
                afterClose: function () {
                    dialogError.destroy();
                },
                contentHeight: "200px",
                contentWidth: "670px",
                verticalScrolling: false
            });

            dialogError.open();

            oMessageView.setModel(myParam, "myParam");
        },
        obtenerErrorOdata: function (response, titulo2, mensaje2) {
            var model = this.getView().getModel("myParam");
            var listErrores = model.getProperty("/listErrores");
            var llaveError = {};
            try {
                var responseText = response.responseText;
                var parser = new DOMParser();
                var xmlDoc = parser.parseFromString(responseText, "text/xml");
                var message = xmlDoc.getElementsByTagName("error")[0].textContent;
                llaveError = {};
                llaveError.clistErroresTitulo = "(" + response.statusCode + ") " + response.statusText;
                llaveError.clistErroresSubTitulo = message;
                llaveError.clistErroresTipo = "Error";
                listErrores.push(llaveError);

            } catch (err) {
                llaveError = {};
                llaveError.clistErroresTitulo = titulo2;
                llaveError.clistErroresSubTitulo = mensaje2;
                llaveError.clistErroresTipo = "Error";
                listErrores.push(llaveError);
            }
            model.setProperty("/listErrores", listErrores);
        },
        obtenerExitoOdata: function (titulo, mensaje) {
            var model = this.getView().getModel("myParam");
            var listErrores = model.getProperty("/listErrores");
            var llaveExito = {};

            llaveExito.clistErroresTitulo = titulo;
            llaveExito.clistErroresSubTitulo = mensaje;
            llaveExito.clistErroresTipo = "Success";
            listErrores.push(llaveExito);
            model.setProperty("/listErrores", listErrores);
        },

        ressEliminarFacturaVerificar: function () {

            var oThis = this;
            var oView = oThis.getView();
            var oModel = oView.getModel("myParam");

            var varFechaJob = oModel.getProperty("/listConsultaResumenFactura/FEC_JOB");
            var varEstado = oModel.getProperty("/listConsultaResumenFactura/ESTADO");
            var varID = oModel.getProperty("/listConsultaResumenFactura/ID_DOC");
            console.log(varFechaJob, varEstado);

            if ((varFechaJob === "" && varEstado === "P") || varEstado === "O" || varEstado === "P" || varEstado === "A" || varEstado === "E") { //varFechaJob !== "" || varEstado !== "P" o sino  || varEstado === "R"
                var objeto = this.getView().byId("ohFac").getBindingContext("myParam").getObject();
                var dialogMensaje = new sap.m.Dialog({
                    draggable: true,
                    resizable: true,
                    contentWidth: "370px",
                    title: "Mensaje de confirmación",
                    content: [
                        new sap.m.Label({
                            text: "¿Está seguro de eliminar la factura " + objeto.ID_FACTURA + "?",
                            wrapping: true,
                            design: "Bold",
                            width: "100%"
                        }),
                        new sap.m.Label({
                            text: "El detalle, las posiciones y los documentos de la factura " + objeto.ID_FACTURA + " serán tambien borrados.",
                            wrapping: true,
                            width: "100%"
                        })
                    ],
                    state: "Error",
                    type: "Message",
                    beginButton: new sap.m.Button({
                        press: function () {
                            dialogMensaje.close();
                            //this.ressEliminarFactura();
                            this.ressEliminarFactura3(varID);
                        }.bind(this),
                        text: "Aceptar"
                    }),
                    endButton: new sap.m.Button({
                        press: function () {
                            dialogMensaje.close();
                        }.bind(this),
                        text: "Cancelar"
                    }),
                    afterClose: function () {
                        dialogMensaje.destroy();
                    },

                    verticalScrolling: false
                });
                dialogMensaje.open();
            } else {
                var dialog2 = new sap.m.Dialog({
                    title: 'Alerta',
                    type: 'Message',
                    state: 'Warning',
                    icon: "sap-icon://batch-payments",
                    content: new sap.m.Text({
                        text: "La Factura ya tiene tratamiento y no se puede eliminar"
                    }),
                    beginButton: new sap.m.Button({
                        text: 'Aceptar',
                        icon: "sap-icon://accept",
                        type: "Transparent",
                        press: function () {
                            dialog2.close();
                        }.bind(this)
                    }),
                    afterClose: function () {
                        dialog2.destroy();
                    }
                });
                dialog2.open();
            }

        },
        _getDatadocsust: function (varTableDocumentConsultar, Nombre) {
            var oConsultaHistorica = [],
                oData = {};
            $.ajax(varTableDocumentConsultar + Nombre, {
                type: "GET",
                async: false,
                success: function (response) {
                    response = response.toString();
                    response = response.split("<t1>");
                    response = response[1];
                    response = response.split("</t1>");
                    response = response[0];
                    var vectorReg = response.split("|");
                    var oJSON = vectorReg
                    console.log(oJSON);
                    var oModel = new JSONModel({
                        consultaHistorica: oJSON
                    });

                    oConsultaHistorica = {
                        response: vectorReg
                    };
                }.bind(this),
                error: function (XMLHttpRequest, textStatus, errorThrown) {
                    oConsultaHistorica = false;
                    console.log("Status: " + textStatus);
                    console.log("Error: " + errorThrown);
                    console.log(XMLHttpRequest);
                }
            });
            return oConsultaHistorica;
        },
        _DeleteDatarepo: function (Nombre, data) {
            var oHeaders = { 'X-CSRF-Token': this.token };
            var oConsultaHistorica = [],
                oData = {};

            var data2 = { //MM-AJUSTES-20250603
                "METHOD": "D",
                "DESC_ADJ": Nombre
            };

            // PARAMETRO SOLO PARA ADMIN
            var oModel = this.getView().getModel("myParam");
            let o_tipo_de_usuario = oModel.getProperty("/listTipoDeUsuario");
            let o_param_tipo_de_usuario = o_tipo_de_usuario === "GADM" ? "&USR=" + oModel.getProperty("/usuarioLoginID") : "";

            $.ajax('/dms/getAdj.php' + o_param_tipo_de_usuario, { //MM-AJUSTES-20250603
                async: false,
                method: 'POST',
                headers: oHeaders,
                data: data2 ? JSON.stringify(data2) : undefined,
                cache: false,
                success: function (response) {
                    response = response.toString();
                    console.log(response);
                    var oJSON = "V";
                    console.log(oJSON);

                    oConsultaHistorica = "V";
                }.bind(this),
                error: function (XMLHttpRequest, textStatus, errorThrown) {
                    oConsultaHistorica = "E";
                    console.log("Status: " + textStatus);
                    console.log("Error: " + errorThrown);
                    console.log(XMLHttpRequest);
                }
            });
            return oConsultaHistorica;
        },
        _DeleteDataTDOC: function (documento) {
            var url = "" + this.varTableURL + "/";
            var oModelOData = new sap.ui.model.odata.v2.ODataModel(url, true);
            var oConsultaHistorica = [],
                oData = {};
            oModelOData.remove(documento, {
                async: false,
                success: function (response) {
                    response = response.toString();
                    console.log(response);
                    var oJSON = "V";
                    console.log(oJSON);

                    oConsultaHistorica = "V";
                }.bind(this),
                error: function (XMLHttpRequest, textStatus, errorThrown) {
                    oConsultaHistorica = "E";
                    console.log("Status: " + textStatus);
                    console.log("Error: " + errorThrown);
                    console.log(XMLHttpRequest);
                }
            });
            return oConsultaHistorica;
        },

        ressEliminarFactura3: function (varID) {

            var oThis = this;
            var oView = oThis.getView();
            var oModel = oView.getModel("myParam");
            var objeto = this.getView().byId("ohFac").getBindingContext("myParam").getObject();
            this.varObjeto1 = objeto;

            this.getView().setBusy(true);

            let oEnvOdata = {
                "METHOD": "D",
                "ID_DOC": varID
            }

            // PARAMETRO SOLO PARA ADMIN
            let o_tipo_de_usuario = oModel.getProperty("/listTipoDeUsuario");
            let o_param_tipo_de_usuario = o_tipo_de_usuario === "GADM" ? "&USR=" + oModel.getProperty("/usuarioLoginID") : "";

            var oHeaders = { 'X-CSRF-Token': this.token };
            new Promise((resolve, reject) => {
                $.ajax('/dms/postReg.php?SOC=' + oModel.getProperty("/usuarioSociedad") + o_param_tipo_de_usuario, { //MM-AJUSTES-20250603
                    async: false,
                    method: 'POST',
                    headers: oHeaders,
                    data: oEnvOdata ? JSON.stringify(oEnvOdata) : undefined,
                    cache: false,
                    success: function (response) {
                        console.log("AJAX SUCCESS");
                        var dialogA = new sap.m.Dialog({
                            title: 'Éxito',
                            type: 'Message',
                            state: 'Success',
                            icon: "sap-icon://accept",
                            content: new sap.m.Text({
                                text: "Se eliminó con éxito la factura '" + this.varObjeto1.ID_FACTURA + "' ."
                            }),
                            beginButton: new sap.m.Button({
                                text: 'Aceptar',
                                icon: "sap-icon://accept",
                                type: "Accept",
                                press: function () {
                                    dialogA.close();
                                }.bind(this)
                            }),
                            afterClose: function () {
                                dialogA.destroy();
                            }
                        });
                        dialogA.open();

                        this.getView().setBusy(false);
                        this.getView().byId("idListMaster1").removeSelections(true);
                        var oProductDetail1PanelCabecera = this.getView().byId("ohFac");
                        oProductDetail1PanelCabecera.setVisible(false);
                        this.getView().byId("idEliminar").setVisible(false);
                        var oProductDetail1PanelIconBar = this.getView().byId("idTabBarFac");
                        oProductDetail1PanelIconBar.setVisible(false);
                        this.inicioListaFacturas();
                    }.bind(this),
                    error: function (data) {
                        console.log("AJAX ERROR");
                        var dialogA = new sap.m.Dialog({
                            title: 'Error',
                            type: 'Message',
                            state: 'Error',
                            icon: "sap-icon://error",
                            content: new sap.m.Text({
                                text: "No se eliminó con éxito la factura '" + this.varObjeto1.ID_FACTURA + ""
                            }),
                            beginButton: new sap.m.Button({
                                text: 'Aceptar',
                                icon: "sap-icon://accept",
                                type: "Accept",
                                press: function () {
                                    dialogA.close();
                                }.bind(this)
                            }),
                            afterClose: function () {
                                dialogA.destroy();
                            }
                        });
                        dialogA.open();

                        this.getView().setBusy(false);
                        this.getView().byId("idListMaster1").removeSelections(true);
                        var oProductDetail1PanelCabecera = this.getView().byId("ohFac");
                        oProductDetail1PanelCabecera.setVisible(false);
                        this.getView().byId("idEliminar").setVisible(false);
                        var oProductDetail1PanelIconBar = this.getView().byId("idTabBarFac");
                        oProductDetail1PanelIconBar.setVisible(false);
                        this.inicioListaFacturas();
                    }.bind(this)
                });
            });
        },



        funValidarConteoDeRegistros: function () {
            if (this.varEstado0 === "E") {
                var dialogA = new sap.m.Dialog({
                    title: 'Error',
                    type: 'Message',
                    state: 'Error',
                    icon: "sap-icon://error",
                    content: new sap.m.Text({
                        text: "No se eliminó con éxito la factura '" + this.varObjeto1.ID_FACTURA + "' - ERROR al leer REPOSITORIO."
                    }),
                    beginButton: new sap.m.Button({
                        text: 'Aceptar',
                        icon: "sap-icon://accept",
                        type: "Accept",
                        press: function () {
                            dialogA.close();
                        }.bind(this)
                    }),
                    afterClose: function () {
                        dialogA.destroy();
                    }
                });
                dialogA.open();
            }
            if (this.varEstado1 === "E") {
                var dialogA = new sap.m.Dialog({
                    title: 'Error',
                    type: 'Message',
                    state: 'Error',
                    icon: "sap-icon://error",
                    content: new sap.m.Text({
                        text: "No se eliminó con éxito la factura '" + this.varObjeto1.ID_FACTURA + "' - ERROR: T_DOC."
                    }),
                    beginButton: new sap.m.Button({
                        text: 'Aceptar',
                        icon: "sap-icon://accept",
                        type: "Accept",
                        press: function () {
                            dialogA.close();
                        }.bind(this)
                    }),
                    afterClose: function () {
                        dialogA.destroy();
                    }
                });
                dialogA.open();
            }

            if (this.varEstado2 === "E") {
                var dialogA = new sap.m.Dialog({
                    title: 'Error',
                    type: 'Message',
                    state: 'Error',
                    icon: "sap-icon://error",
                    content: new sap.m.Text({
                        text: "No se eliminó con éxito la factura '" + this.varObjeto1.ID_FACTURA + "' - ERROR: Document Service."
                    }),
                    beginButton: new sap.m.Button({
                        text: 'Aceptar',
                        icon: "sap-icon://accept",
                        type: "Accept",
                        press: function () {
                            dialogA.close();
                        }.bind(this)
                    }),
                    afterClose: function () {
                        dialogA.destroy();
                    }
                });
                dialogA.open();
            }

            if (this.varEstado3 === "E") {
                var dialogA = new sap.m.Dialog({
                    title: 'Error',
                    type: 'Message',
                    state: 'Error',
                    icon: "sap-icon://error",
                    content: new sap.m.Text({
                        text: "No se eliminó con éxito la factura '" + this.varObjeto1.ID_FACTURA + "' - ERROR: T_FAC_DET."
                    }),
                    beginButton: new sap.m.Button({
                        text: 'Aceptar',
                        icon: "sap-icon://accept",
                        type: "Accept",
                        press: function () {
                            dialogA.close();
                        }.bind(this)
                    }),
                    afterClose: function () {
                        dialogA.destroy();
                    }
                });
                dialogA.open();
            }

            if (this.varEstado4 === "E") {
                var dialogA = new sap.m.Dialog({
                    title: 'Error',
                    type: 'Message',
                    state: 'Error',
                    icon: "sap-icon://error",
                    content: new sap.m.Text({
                        text: "No se eliminó con éxito la factura '" + this.varObjeto1.ID_FACTURA + "' - ERROR: T_FAC_POS."
                    }),
                    beginButton: new sap.m.Button({
                        text: 'Aceptar',
                        icon: "sap-icon://accept",
                        type: "Accept",
                        press: function () {
                            dialogA.close();
                        }.bind(this)
                    }),
                    afterClose: function () {
                        dialogA.destroy();
                    }
                });
                dialogA.open();
            }
        },

        dialogAdjuntarDocumento: function () {
            var dialogB = new sap.m.Dialog({
                icon: "sap-icon://database",
                title: "Adjuntar documento",
                type: "Message",
                state: "Success",
                contentWidth: "700px",
                content: [new FileUploader({
                    id: "filterId",
                    width: "100%",
                    sameFilenameAllowed: false,
                    placeholder: "Ingrese documento ...",
                    style: "Transparent",
                    buttonText: "Navegar",
                    icon: "sap-icon://laptop"
                })],
                beginButton: new sap.m.Button({
                    text: "Guardar",
                    icon: "sap-icon://save",
                    type: "Accept",
                    press: function () { }
                }),
                endButton: new sap.m.Button({
                    text: "Cerrar",
                    icon: "sap-icon://decline",
                    type: "Reject",
                    press: function () {
                        dialogB.close();
                    }.bind(this)
                }),
                afterClose: function () {
                    dialogB.destroy();
                }
            });
            dialogB.open();
        },

        btnDescargarPDF: function () {

            var oThis = this;
            var oModel = oThis.getView().getModel("myParam");

            var varTblItemFacturas = oModel.getProperty("/listConsultaResumenFactura");

            var fullHtml = "";
            var header = this.getHeaderForm(varTblItemFacturas);
            fullHtml += header;

            var configuracion_ventana = "menubar=yes,location=yes,resizable=yes,scrollbars=yes,status=yes";
            var wind = window.open("", "prntExample", configuracion_ventana);
            wind.document.write(fullHtml);
            setTimeout(function () {
                wind.print();
                wind.close();
            }, 1000);
        },

        getHeaderForm: function (modelData) {

            var calculo = parseFloat(modelData.TOTAL_IMP) - parseFloat(modelData.TOTAL_IGV);
            calculo = calculo.toFixed(2);

            return "<hr/><div>" +
                "<H1>Factura              : " + modelData.ID_FACTURA + "</H1>" +
                "<p><H3>" + modelData.NOM_DEM_RAZ_ADQ + "</H3></p>" +
                "<p><H2>" + modelData.NOM_COMERCIAL + "</H2></p>" +
                "<div style=float:left>" +
                "<p><b>RUC Proveedor          : </b>" + modelData.US_RUC + "</p>" +
                "<p><b>Versión UBL            : </b>" + modelData.UBL + "</p>" + //CO_FACTURA
                "<p><b>Estado                 : </b>" + this.formatTipoEStado(modelData.ESTADO) + "</p>" +
                "<p><b>Fecha de pre registro  : </b>" + modelData.FC_FEC_REGISTRO + "</p>" +
                "<p><b>Hora de pre registro   : </b>" + modelData.FC_HORA_REGISTRO + "</p>" +
                "</div><div style=float:right>" +
                "<p><b>RUC Empresa            : </b>" + modelData.EM_RUC + "</p>" +
                "<p><b>Carga                  : </b>" + this.formatTipoCarga(modelData.TIPO_CARGA) + "</p>" +
                "<p><b>Total IGV              : </b>" + modelData.TOTAL_IGV + " " + modelData.MONEDA + "</p>" +
                "<p><b>Total Importe sin IGV  : </b>" + calculo + " " + modelData.MONEDA + "</p>" +
                "<p><b>Total Importe con IGV  : </b>" + modelData.TOTAL_IMP + " " + modelData.MONEDA + "</p>" +
                "</div></div>";
        },
        onPress_logout: function () { window.location.replace('./logout'); },
    });
});