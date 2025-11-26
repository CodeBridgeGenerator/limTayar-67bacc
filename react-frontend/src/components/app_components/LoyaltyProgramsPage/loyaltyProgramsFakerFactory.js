
import { faker } from "@faker-js/faker";
export default (user,count) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
partId: faker.datatype.number(""),
partName: faker.datatype.number(""),
description: faker.datatype.number(""),
quantityInStock: faker.datatype.number(""),
price: faker.datatype.number(""),
supplierId: faker.datatype.number(""),

updatedBy: user._id,
createdBy: user._id
        };
        data = [...data, fake];
    }
    return data;
};
