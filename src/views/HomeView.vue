<script setup lang="ts">
import Footer from '@/components/Footer.vue'
import Navbar from '@/components/Navbar.vue'
import { RouterLink } from 'vue-router'
</script>

<template>
  <div class="container position-relative" style="min-height: 100vh">
    <div
      class="d-md-none position-absolute"
      style="
        top: 0;
        bottom: 0;
        left: 0;
        right: 0;
        background-image: url(https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=1920&auto=format&fit=crop);
        background-position: center center;
      "
    ></div>
    <Navbar />
    <img
      class="d-none d-md-block img-fluid"
      src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=1920&auto=format&fit=crop"
      alt="陰瑜伽靜心"
    />
    <div class="position-absolute top-0 start-0 bottom-0 end-0">
      <div class="h-100 d-flex flex-column justify-content-center align-items-center text-white">
        <h2>靜心陰瑜伽</h2>
        <p class="mb-0">沉浸在柔和的伸展韻律中，深層放鬆身心靈</p>
        <RouterLink to="/products" class="btn btn-dark rounded-3 mt-6">瑜伽選物</RouterLink>
      </div>
    </div>
  </div>
  <div class="container">
    <div class="row mt-5">
      <div class="col-md-4 mt-md-4">
        <div class="card border-0 mb-4">
          <img
            style="height: 300px"
            src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=999&auto=format&fit=crop"
            class="card-img-top rounded-0 object-fit-cover"
            alt="陰瑜伽基礎課程"
          />
          <div class="card-body text-center">
            <h4>陰瑜伽基礎課程</h4>
            <div class="d-flex justify-content-between">
              <p class="card-text text-muted mb-0">
                初次體驗陰瑜伽的完美入門。透過溫柔的長時間伸展，深入筋膜與結締組織，釋放深層壓力與緊繃。在靜謐的氛圍中，學習如何與身體對話，找回內在的寧靜與平衡。適合所有程度，讓您的身心靈開始一場深度療癒之旅。
              </p>
            </div>
          </div>
        </div>
      </div>
      <div class="col-md-4 mt-md-4">
        <div class="card border-0 mb-4">
          <img
            style="height: 300px"
            src="https://images.unsplash.com/photo-1545389336-cf090694435e?q=80&w=1064&auto=format&fit=crop"
            class="card-img-top rounded-0 object-fit-cover"
            alt="專業瑜伽輔具組"
          />
          <div class="card-body text-center">
            <h4>專業瑜伽輔具組</h4>
            <div class="d-flex justify-content-between">
              <p class="card-text text-muted mb-0">
                精選陰瑜伽練習必備輔具。包含天然軟木瑜伽磚、有機棉抱枕、純羊毛毯及防滑瑜伽墊。每件輔具都經過精心設計，提供最舒適的支撐，讓您在長時間的體式停留中，能夠完全放鬆，深入練習。材質環保天然，觸感溫潤，為您的練習增添質感。
              </p>
            </div>
          </div>
        </div>
      </div>
      <div class="col-md-4 mt-md-4">
        <div class="card border-0 mb-4">
          <img
            style="height: 300px"
            src="https://images.unsplash.com/photo-1552196563-55cd4e45efb3?q=80&w=1026&auto=format&fit=crop"
            class="card-img-top rounded-0 object-fit-cover"
            alt="冥想與呼吸工作坊"
          />
          <div class="card-body text-center">
            <h4>冥想與呼吸工作坊</h4>
            <div class="d-flex justify-content-between">
              <p class="card-text text-muted mb-0">
                結合陰瑜伽與正念冥想的深度體驗。學習如何運用呼吸調節神經系統，在體式中安住當下。透過引導式冥想，釋放情緒壓力，培養內在覺察力。適合想要更深入探索身心連結的練習者，讓您在忙碌生活中，找到屬於自己的寧靜時刻
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <div class="bg-light mt-7">
    <div class="container">
      <div class="row justify-content-center py-7">
        <div class="col-md-6 text-center">
          <h3>學員分享</h3>
          <p class="my-5">
            "在靜心陰瑜伽練習了三個月，真的改變了我的生活。老師的引導非常溫柔細膩，讓我學會如何在體式中放鬆，不再與身體對抗。每次下課都覺得整個人輕盈許多，連睡眠品質都改善了。這裡的環境很舒適，音樂和香氛都讓人感到平靜，是我每週最期待的時光。"
          </p>
          <p><small>—台北市 林小姐—</small></p>
        </div>
      </div>
    </div>
  </div>
  <div class="container my-7">
    <div class="row">
      <div class="col-md-6">
        <img
          src="https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?q=80&w=1200&auto=format&fit=crop"
          alt="瑜伽老師指導"
          class="img-fluid"
        />
      </div>
      <div class="col-md-4 m-auto text-center">
        <h4 class="mt-4">專業師資團隊</h4>
        <p class="text-muted">
          我們的老師均持有國際認證，擁有豐富的陰瑜伽教學經驗。每位老師都能細心觀察學員狀態，提供個別化的調整與建議，確保您在安全舒適的環境中深度練習。
        </p>
      </div>
    </div>
    <div class="row flex-row-reverse justify-content-between mt-4">
      <div class="col-md-6">
        <img
          src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=1200&auto=format&fit=crop"
          alt="瑜伽練習空間"
          class="img-fluid"
        />
      </div>
      <div class="col-md-4 m-auto text-center">
        <h4 class="mt-4">舒適練習空間</h4>
        <p class="text-muted">
          精心設計的練習空間，採用溫暖的燈光、天然精油香氛，以及療癒音樂，營造最適合深度放鬆的氛圍。我們提供充足的輔具，讓每位學員都能找到最舒適的練習方式。
        </p>
      </div>
    </div>
  </div>
  <Footer />
</template>

<style lang="scss" scoped></style>
