import { firestoreService, where } from '@/firebase/firestore'
import type {
  GetAllProductsResponse,
  GetProductDetailResponse,
  GetProductsResponse,
  Product,
} from '@/types/product'

export const apiGetProducts = async (params?: {
  page?: string
  category?: string
}): Promise<{ data: GetProductsResponse }> => {
  try {
    let products: Product[]

    if (params?.category) {
      products = await firestoreService.getAll<Product>(
        'products',
        where('category', '==', params.category),
      )
    } else {
      products = await firestoreService.getAll<Product>('products')
    }

    // Filter enabled products
    products = products.filter((p) => p.is_enabled === 1)

    // Simple pagination
    const page = parseInt(params?.page || '1')
    const pageSize = 12
    const startIndex = (page - 1) * pageSize
    const endIndex = startIndex + pageSize
    const paginatedProducts = products.slice(startIndex, endIndex)

    return {
      data: {
        success: true,
        products: paginatedProducts,
        pagination: {
          total_pages: Math.ceil(products.length / pageSize),
          current_page: page,
          has_pre: page > 1,
          has_next: endIndex < products.length,
          category: params?.category || '',
        },
        messages: [],
      },
    }
  } catch (error) {
    throw error
  }
}

export const apiGetAllProducts = async (): Promise<{ data: GetAllProductsResponse }> => {
  try {
    const products = await firestoreService.getAll<Product>('products')
    const enabledProducts = products.filter((p) => p.is_enabled === 1)

    return {
      data: {
        success: true,
        products: enabledProducts,
      },
    }
  } catch (error) {
    throw error
  }
}

export const apiGetProductDetail = async (
  id: string,
): Promise<{ data: GetProductDetailResponse }> => {
  try {
    const product = await firestoreService.getById<Product>('products', id)

    if (!product) {
      throw new Error('Product not found')
    }

    return {
      data: {
        success: true,
        product,
      },
    }
  } catch (error) {
    throw error
  }
}
