
    module.exports = function (app) {
        const modelName = "servicerecords";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            invoiceId: { type: Schema.Types.ObjectId, ref: "invoices", comment: "InvoiceID, dropdown, false, true, true, true, true, true, true, invoices, invoices, one-to-one, serviceDate," },
serviceId: { type: Schema.Types.ObjectId, ref: "services", comment: "ServiceID, dropdown, false, true, true, true, true, true, true, services, services, one-to-one, serviceName," },
vehicleId: { type: Schema.Types.ObjectId, ref: "vehicles", comment: "VehicleID, dropdown, false, true, true, true, true, true, true, vehicles, vehicles, one-to-one, licensePlate," },
technicianId: { type: Schema.Types.ObjectId, ref: "technicians", comment: "TechnicianID, dropdown, false, true, true, true, true, true, true, technicians, technicians, one-to-one, firstName," },
serviceDate: { type: Date, comment: "ServiceDate, p_calendar, false, true, true, true, true, true, true, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true }
          },
          {
            timestamps: true
        });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };