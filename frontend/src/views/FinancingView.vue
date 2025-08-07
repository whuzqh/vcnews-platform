<template>
  <div class="financing-view">
    <h2>路演时刻</h2>
    <ul>
      <li v-for="(item, index) in financingData" :key="index">
        {{ index + 1 }} - 
        <a href="#" target="_blank">
          {{ item.project }} - {{ item.region }} ({{ item.round }})
        </a>
        <div class="details">
          金额: {{ item.amount }} | 投资方: {{ item.investors }} | 日期: {{ item.date }}
        </div>
      </li>
    </ul>
  </div>
</template>

<script>
export default {
  name: 'FinancingView',
  props: {
    financingData: {
      type: Array,
      required: true
    }
  }
};
</script>

<style scoped>
.financing-view {
  padding: 20px;
}
ul {
  list-style: none;
  padding: 0;
}
li {
  margin: 10px 0;
  padding: 10px;
  background: #f5f5f5;
  border-radius: 4px;
}
.details {
  font-size: 14px;
  color: #666;
  margin-top: 4px;
}
</style>