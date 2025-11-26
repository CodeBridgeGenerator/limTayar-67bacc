
import { faker } from "@faker-js/faker";
export default (user,count,customerIdIds) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
customerId: customerIdIds[i % customerIdIds.length],
make: faker.lorem.sentence(1),
model: faker.lorem.sentence(1),
year: faker.lorem.sentence(1),
licensePlate: faker.lorem.sentence(1),
vin: faker.lorem.sentence(1),

updatedBy: user._id,
createdBy: user._id
        };
        data = [...data, fake];
    }
    return data;
};
