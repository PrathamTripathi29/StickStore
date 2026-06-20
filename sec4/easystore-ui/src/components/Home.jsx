import products from "../data/products";
import PageHeading from "../PageHeading";
import ProductListings from "./ProductListings";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Home() {
    return (
        <div className="home-container">
            <button className="btn btn-primary">Submit</button>
            <PageHeading title="Explore Eazy Stickers!">
                Add a touch of cretivity to your space with our wide range of fun and unique stickers.
                Perfect for any occasion!
            </PageHeading>
            <ProductListings products={products}/> 
        </div>
    );
}