import { initializeApp } from 'firebase/app'
import { doc, getFirestore, setDoc } from 'firebase/firestore'
import { readFileSync } from 'fs'

const firebaseConfig = {
  apiKey: 'AIzaSyBFqJ4Ocln1C_BxpJf9Xo9NS-0nSM-SQXo',
  authDomain: 'ts-yoga.firebaseapp.com',
  projectId: 'ts-yoga',
  storageBucket: 'ts-yoga.firebasestorage.app',
  messagingSenderId: '583686504676',
  appId: '1:583686504676:web:ba01470af6aa15986decf1',
}

const app = initializeApp(firebaseConfig)
const db = getFirestore(app)

const productsData = JSON.parse(readFileSync('./firestore-data.json', 'utf-8'))

async function importProducts() {
  console.log('開始匯入產品資料...')

  try {
    for (const product of productsData.products) {
      const { id, ...productData } = product
      await setDoc(doc(db, 'products', id), productData)
      console.log(`✅ 已匯入: ${product.title}`)
    }

    console.log('\n🎉 所有產品匯入完成！')
    console.log(`總共匯入 ${productsData.products.length} 個產品`)
    process.exit(0)
  } catch (error) {
    console.error('❌ 匯入失敗:', error)
    process.exit(1)
  }
}

importProducts()
