

<template>
 <div  v-for="(item,i) in datas" :key="item.id">

  <div class="ss">
    <p> id:{{ item.id }}</p>
  <p> Name:{{ item.name }}</p>
  <p> Department:{{ item.dept }}</p>
  <button>details</button>

  </div>

 </div>
  
</template>

<script setup>
const datas = [
  {
    "id": 1,
    "name": "sohel",
    "dept":"ice"
  },
  {
    "id": 2,
    "name": "sohel",
    "dept":"ice"
  },
  {
    "id": 3,
    "name": "sohel",
    "dept":"ice"
  },
  {
    "id": 4,
    "name": "sohel",
    "dept":"ice"
  },
  {
    "id": 4,
    "name": "sohel",
    "dept":"ice"
  },
]
</script>
<style scoped>
.ss{
  border: 2px solid red;
  margin: 4px;
  padding: 4px;
}
</style>
