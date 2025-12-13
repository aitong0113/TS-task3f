import { firestoreService, where } from '@/firebase/firestore'
import type {
  ApplyCouponResponse,
  CreateOrderResponse,
  ProcessPaymentResponse,
} from '@/types/order'
import { apiGetCart } from './cart'

const CART_USER_ID = 'local_user'

type Order = {
  id?: string
  userId: string
  user: {
    name: string
    email: string
    tel: string
    address: string
  }
  message?: string
  total: number
  create_at: number
  is_paid: boolean
}

type Coupon = {
  id?: string
  code: string
  percent: number
  is_enabled: number
}

export const apiCreateOrder = async (data: {
  user: {
    name: string
    email: string
    tel: string
    address: string
  }
  message?: string
}): Promise<{ data: CreateOrderResponse }> => {
  try {
    // Get cart total
    const cartResponse = await apiGetCart()
    const total = cartResponse.data.data.final_total

    const order: Order = {
      userId: CART_USER_ID,
      user: data.user,
      message: data.message,
      total,
      create_at: Date.now(),
      is_paid: false,
    }

    const orderId = await firestoreService.add('orders', order)

    // Clear cart after order creation
    const cartItems = await firestoreService.getAll('carts', where('userId', '==', CART_USER_ID))
    await Promise.all(cartItems.map((item: any) => firestoreService.delete('carts', item.id)))

    return {
      data: {
        success: true,
        message: 'Order created successfully',
        total,
        create_at: order.create_at,
        orderId,
      },
    }
  } catch (error) {
    throw error
  }
}

export const apiProcessPayment = async (
  orderId: string,
): Promise<{ data: ProcessPaymentResponse }> => {
  try {
    await firestoreService.update<Order>('orders', orderId, {
      is_paid: true,
    })

    return {
      data: {
        success: true,
        message: 'Payment processed successfully',
      },
    }
  } catch (error) {
    throw error
  }
}

export const apiApplyCoupon = async (
  couponCode: string,
): Promise<{ data: ApplyCouponResponse }> => {
  try {
    const coupons = await firestoreService.getAll<Coupon>(
      'coupons',
      where('code', '==', couponCode),
    )

    if (coupons.length === 0 || coupons[0].is_enabled !== 1) {
      throw new Error('Invalid coupon code')
    }

    const coupon = coupons[0]
    const cartResponse = await apiGetCart()
    const total = cartResponse.data.data.total
    const discount = total * (coupon.percent / 100)
    const final_total = Math.round(total - discount)

    return {
      data: {
        success: true,
        message: 'Coupon applied successfully',
        data: {
          final_total,
        },
      },
    }
  } catch (error) {
    throw error
  }
}
