<template>

    <div class="card shadow-sm border-0">

        <div class="card-body">

            <h4 class="fw-bold mb-4">

                Recent Orders

            </h4>

            <table class="table">

                <thead>

                    <tr>

                        <th>ID</th>

                        <th>Status</th>

                        <th>Total</th>

                        <th></th>

                    </tr>

                </thead>

                <tbody>

                    <tr v-for="item in orders" :key="item.id">

                        <td>

                            #{{ item.id }}

                        </td>

                        <td>

                            {{ item.status }}

                        </td>

                        <td>

                            {{ item.total }}

                        </td>

                        <td>

                            <button class="btn btn-outline-dark btn-sm">

                                View

                            </button>

                        </td>

                    </tr>

                </tbody>

            </table>

        </div>

    </div>

</template>

<script setup>

import { ref } from "vue"

const orders = ref([

    {

        id: 1023,

        status: "Delivered",

        total: "$89"

    },

    {

        id: 1020,

        status: "Shipping",

        total: "$145"

    },

    {

        id: 1018,

        status: "Cancelled",

        total: "$40"

    }

])

</script>