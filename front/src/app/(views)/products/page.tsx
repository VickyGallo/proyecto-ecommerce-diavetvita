import React from "react"
import { categories } from "../../../../helpers/categories"


const ProductsPage = async ({
    searchParams,
}: {
    searchParams?: SearchParams<{ category: string}>;
}) => {
    const { category = undefined } = (await searchParams) || {};
    console.log("Category:", category);

    return (
       <div>
        <div>
         {categories.map((category) => (
                    <div key={category.id}>
                        <h2>{category.name}</h2>
            </div>
          ))}
        </div>
        <div />
        )
        }


export default ProductsPage 