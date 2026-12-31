<script setup lang="ts">
import { Text, Heading, BulletItem, BulletList } from "@lauvivans/kami";
</script>

<template>
  <Heading :level="2">About</Heading>
  <Text
    >Kura is an app that keeps places to visit, links to read and media to watch
    or play, with collections that mix all three. It also remembers where you
    stopped in each one.</Text
  >
  <Text
    >The name comes from 蔵 (kura), the Japanese storehouse where families kept
    their valuables.</Text
  >
  <Text
    >Its character, also called Kura, is the woman who looks after the
    storehouse. She holds her bun with its key, sits on a chest of drawers and
    speaks in short, warm sentences.</Text
  >

  <Heading :level="2">My activities</Heading>

  <BulletList>
    <BulletItem
      >Designed the interface in a clickable prototype with plain HTML, CSS and
      JavaScript, with light and dark themes</BulletItem
    >
    <BulletItem
      >Designed the character with flat shapes, in poses that follow what is
      happening on the screen</BulletItem
    >
    <BulletItem
      >Designed the home as a launcher, with a portrait of Kura and a grid of
      illustrated icons</BulletItem
    >
    <BulletItem
      >Designed an illustrated map for the places, with pins and
      photos</BulletItem
    >
    <BulletItem
      >Designed the progress of each item, the search and a random pick for when
      it's hard to choose</BulletItem
    >
  </BulletList>

  <Heading :level="4">Where you can access</Heading>

  <Text>Kura is in the design stage and not online yet.</Text>
</template>
