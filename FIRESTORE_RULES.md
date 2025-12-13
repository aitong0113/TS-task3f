# Firestore 安全規則

請在 Firebase Console 設定以下規則：

1. 前往：https://console.firebase.google.com/project/ts-yoga/firestore/rules

2. 複製以下規則並點擊「發布」：

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // 商品 - 所有人可讀取
    match /products/{productId} {
      allow read: if true;
      allow write: if false;
    }

    // 購物車 - 所有人可讀寫（開發環境）
    match /carts/{cartId} {
      allow read, write: if true;
    }

    // 訂單 - 所有人可讀寫（開發環境）
    match /orders/{orderId} {
      allow read, write: if true;
    }

    // 優惠券 - 所有人可讀取
    match /coupons/{couponId} {
      allow read: if true;
      allow write: if false;
    }
  }
}
```

**重要：** 這是開發環境規則，生產環境需要加入身份驗證！
