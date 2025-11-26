
    module.exports = function (app) {
        const modelName = "maintenanceschedules";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            vehicleId: { type: Schema.Types.ObjectId, ref: "vehicles", comment: "VehicleID, dropdown, false, true, true, true, true, true, true, vehicles, vehicles, one-to-one, licensePlate," },
serviceId: { type: Schema.Types.ObjectId, ref: "services", comment: "ServiceID, dropdown, false, true, true, true, true, true, true, services, services, one-to-one, serviceName," },
nextServiceDate: { type: Date, comment: "NextServiceDate, p_calendar, false, true, true, true, true, true, true, , , , ," },
notes: { type:  String , minLength: 2, maxLength: 999, index: true, trim: true, comment: "Notes, editor, false, true, true, true, true, true, true, , , , ," },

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