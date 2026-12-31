<script setup lang="ts">
import {
  Text,
  Heading,
  BulletItem,
  BulletList,
  LinkMention,
} from "@lauvivans/kami";
</script>

<template>
  <Heading :level="2">About</Heading>
  <Text
    >Hoshi is a wishlist app for friends and family. Each person keeps a list
    and can reserve gifts from other people's lists, and the owner never sees
    that an item was reserved. Lists are only visible between people who
    connected through an invite link.</Text
  >
  <Text
    >The name plays on two Japanese words: 星 (hoshi), star, and 欲しい
    (hoshii), "I want". The look comes from Tanabata, the star festival, when
    people write wishes on strips of paper and hang them on bamboo.</Text
  >
  <Text
    >Its character, also called Hoshi, is a child in a coral yukata in front of
    the full moon, who opens every screen with a short comment and keeps
    everyone's secrets.</Text
  >

  <Heading :level="2">My activities</Heading>

  <BulletList>
    <BulletItem
      >Designed the interface and the character in a cut paper style, with flat
      shapes and four moods that follow the screen</BulletItem
    >
    <BulletItem
      >Built the API with Node.js, Express and PostgreSQL, and the interface
      with plain HTML, CSS and JavaScript</BulletItem
    >
    <BulletItem
      >Developed accounts with hashed passwords and sessions kept in the
      database</BulletItem
    >
    <BulletItem
      >Developed the wishlists and the gift reservations, which two people can't
      make for the same item</BulletItem
    >
    <BulletItem
      >Developed the connections between people, with invite links valid for 7
      days</BulletItem
    >
    <BulletItem
      >Set up API tests and a CI workflow with lint, format and
      tests</BulletItem
    >
  </BulletList>

  <Heading :level="4">Where you can access</Heading>

  <Text
    >Hoshi is a prototype and isn't online yet. The code is on GitHub, with the
    steps to run it locally.</Text
  >

  <LinkMention href="https://github.com/lauvivans/hoshi" emoji="🌟"
    >Hoshi on GitHub</LinkMention
  >
</template>
