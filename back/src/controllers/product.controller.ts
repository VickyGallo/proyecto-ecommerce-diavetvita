import { Request, Response } from "express";
import { catchedController } from "../utils/catchedController";
import { getProductsByIdCategoryService, getProductsByIdService, getProductsService } from "../services/products.service";

export const getProducts = catchedController(
  async (req: Request, res: Response) => {
    const products = await getProductsService();
    res.json(products);
  }
);

export const getProductById = catchedController(
  async (req: Request, res: Response) => {
    const productId = req.params.id;
    
    if(!productId){
      return res.status(400).json({ error: "Product Id is required " });
    }
    const product = await getProductsByIdService(productId);
    
    res.json(product);
  }
);

export const getProductsByCategoryId = catchedController(
  async (req: Request, res: Response) => {
    const categoryId = req.params.categoryId;
    
    if(!categoryId){
      return res.status(400).json({ error: "Category Id is required " });
    }
    const productByCategory = await getProductsByIdCategoryService(categoryId);
    
    res.json(productByCategory);
  }
);


