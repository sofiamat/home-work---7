import Handlebars from "handlebars";
import productListTemlate from "bundle-text:../temlates/products-list.hbs";
import { products } from "./data.js";

const productsContainer = document.querySelector("[data-products-container]");

const productsTemlate = Handlebars.compile(productListTemlate);
const productsMurkup = productsTemlate(products);

productsContainer.innerHTML = productsMurkup;
