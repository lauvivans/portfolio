<script setup lang="ts">
import {
  Text,
  LinkMention,
  Heading,
  BulletItem,
  BulletList,
} from "@lauvivans/kami";
</script>

<template>
  <Heading :level="2">About</Heading>
  <Text
    >In Yoko! you can track the amount of days since you performed an action,
    and also, how many days until a certain event.
  </Text>
  <Text
    >Its character, also called Yoko, is a girl in an octopus hoodie who runs a
    haunted café, always with a little octopus by her side. The little octopus
    alone is the logo.</Text
  >

  <Heading :level="2">Reasons</Heading>
  <Text
    >I was searching for an app to take track of the countdown of important
    events and despite I found a really good one, I needed to register more than
    it was possible. I thought it would be a good idea for resuming React.js
    studies and create something for my personal use that I was actually
    needing.</Text
  >

  <Heading :level="2">My activities</Heading>

  <BulletList>
    <BulletItem>
      Developed a set of filters to retrieve data based on months
    </BulletItem>
    <BulletItem>
      Developed a set of sorters: by Creation (default), by Color, by Alphabet,
      and by Date
    </BulletItem>
    <BulletItem>
      Developed theme switching (Light and Dark) and layout switching (List and
      Grid)
    </BulletItem>
    <BulletItem
      >Integrate the project with Zustand, to make it easier to control global
      state, as this application needs a lot of state management</BulletItem
    >
    <BulletItem
      >Integrate the project with react router to switch between countdown page
      and actions page</BulletItem
    >
    <BulletItem
      >Designed the next features (tasks, routines, notes, lists and mood) and
      the design system in HTML pages, which work as the design
      source</BulletItem
    >
    <BulletItem
      >Drew Yoko, the little octopus and a character for each feature in code,
      as SVG</BulletItem
    >
    <BulletItem>Built the help center with Astro Starlight</BulletItem>
  </BulletList>

  <Heading :level="4">Where you can access</Heading>

  <LinkMention href="https://yoko.arualvivan.com" emoji="🐙">Yoko!</LinkMention>

  <LinkMention href="https://yoko.arualvivan.com/docs/" emoji="📖"
    >Yoko! help center</LinkMention
  >
</template>
