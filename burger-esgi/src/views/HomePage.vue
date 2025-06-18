<script setup lang="ts">
import burgerImage from '@/assets/BurgerSlide.jpg';
import burgerHome from '@/assets/BurgerHomePage.jpeg';
import "@/assets/HomePage.css"
import { ref } from 'vue'
const show = ref(false)
</script>


<template>
    <div class="container-slide"> 
    <img :src="burgerImage" alt="Burger" class="slide" loading="lazy" />
    <h2>Heyyyy! On vous propose les meilleurs Burgers ! </h2>
    </div>
    
    <h3><p>
        Chez <strong>Burger Factory</strong>, nous vous proposons une sélection de burgers artisanaux, 
        préparés avec des ingrédients frais, du pain moelleux et une viande savoureuse. 
        Que vous soyez fan du classique cheeseburger ou curieux de tester nos recettes originales, 
        il y en a pour tous les goûts !
      </p>
    <img :src="burgerHome" alt="BurgerHome" class="burgerHome"  loading="lazy" />
    </h3> 

  



</template>


