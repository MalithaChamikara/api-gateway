import { Body, Controller, Get, Inject, Post } from '@nestjs/common';
import { ClientGrpc } from '@nestjs/microservices';
import { Observable } from 'rxjs';

interface ProductService {
  getProducts(data: {}): Observable<{
    products: Array<{ id: number; name: string; price: number; stock: number }>;
  }>;
  addProduct(data: {
    name: string;
    price: number;
    stock: number;
  }): Observable<{
    product: { id: number; name: string; price: number; stock: number };
  }>;
}

@Controller('products')
export class ProductsController {
  private productService: ProductService;

  constructor(@Inject('PRODUCT_SERVICE') private client: ClientGrpc) {}

  onModuleInit() {
    this.productService =
      this.client.getService<ProductService>('ProductService');
  }

  @Get()
  getProducts() {
    return this.productService.getProducts({});
  }

  @Post()
  addProduct(@Body() product: { name: string; price: number; stock: number }) {
    return this.productService.addProduct(product);
  }
}
