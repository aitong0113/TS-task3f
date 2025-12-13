import { firestoreService } from '@/firebase/firestore'
import type {
  AddCartItemResponse,
  DeleteCartItemResponse,
  GetCartResponse,
  UpdateCartItemResponse,
} from '@/types/cart'
import type { Product } from '@/types/product'

// Use localStorage to simulate a user cart (in real app, use Firebase Auth)
const CART_USER_ID = 'local_user'

type CartItem = {
  id?: string
  userId: string
  product_id: string
  qty: number
  product?: Product
  total?: number
  final_total?: number
}

export const apiGetCart = async (): Promise<{ data: GetCartResponse }> => {
  try {
    const cartItems = await firestoreService.getAll<CartItem>('carts')
    const userCartItems = cartItems.filter((item) => item.userId === CART_USER_ID)

    // Fetch product details for each cart item
    const cartsWithProducts = await Promise.all(
      userCartItems.map(async (item) => {
        const product = await firestoreService.getById<Product>('products', item.product_id)
        const total = product ? product.price * item.qty : 0
        return {
          ...item,
          product,
          total,
          final_total: total,
          coupon: undefined,
        }
      }),
    )

    const total = cartsWithProducts.reduce((sum, item) => sum + (item.total || 0), 0)

    return {
      data: {
        success: true,
        data: {
          carts: cartsWithProducts as any,
          total,
          final_total: total,
        },
        messages: [],
      },
    }
  } catch (error) {
    throw error
  }
}

export const apiAddCartItem = async (params: {
  product_id: string
  qty: number
}): Promise<{ data: AddCartItemResponse }> => {
  try {
    const product = await firestoreService.getById<Product>('products', params.product_id)

    if (!product) {
      throw new Error('Product not found')
    }

    const cartItem: CartItem = {
      userId: CART_USER_ID,
      product_id: params.product_id,
      qty: params.qty,
    }

    const id = await firestoreService.add('carts', cartItem)
    const total = product.price * params.qty

    return {
      data: {
        success: true,
        message: 'Item added to cart',
        data: {
          product_id: params.product_id,
          qty: params.qty,
          id,
          total,
          final_total: total,
          product: product as any,
        },
        messages: [],
      },
    }
  } catch (error) {
    throw error
  }
}

export const apiUpdateCartItem = async (params: {
  product_id: string
  qty: number
  id: string
}): Promise<{ data: UpdateCartItemResponse }> => {
  try {
    await firestoreService.update<CartItem>('carts', params.id, {
      qty: params.qty,
    })

    const product = await firestoreService.getById<Product>('products', params.product_id)
    const total = product ? product.price * params.qty : 0

    return {
      data: {
        success: true,
        message: 'Cart item updated',
        data: {
          product_id: params.product_id,
          qty: params.qty,
          id: params.id,
          total,
          final_total: total,
          product: product as any,
        },
        messages: [],
      },
    }
  } catch (error) {
    throw error
  }
}

export const apiDeleteCartItem = async (
  cartId: string,
): Promise<{ data: DeleteCartItemResponse }> => {
  try {
    await firestoreService.delete('carts', cartId)

    return {
      data: {
        success: true,
        message: 'Cart item deleted',
        messages: [],
      },
    }
  } catch (error) {
    throw error
  }
}
