# WEB103 Prework - *Creatorverse*

Submitted by: **Kajol Parikh**

About this web app: **Creatorverse is a full-stack React app where you can browse, add, edit, and delete your favorite content creators. Each creator has a name, a link to their channel, a description, and an image, all stored in and served from a Supabase database. It's themed after a sunset beach landscape 🌅🌴.**

Time spent: **4.5** hours

## Required Features

The following **required** functionality is completed:

- [x] **A logical component structure in React is used to create the frontend of the app**
- [x] **At least five content creators are displayed on the homepage of the app**
- [x] **Each content creator item includes their name, a link to their channel/page, and a short description of their content**
- [x] **API calls use the async/await design pattern via Axios or fetch()**
- [x] **Clicking on a content creator item takes the user to their details page, which includes their name, url, and description**
- [x] **Each content creator has their own unique URL**
- [x] **The user can edit a content creator to change their name, url, or description**
- [x] **The user can delete a content creator**
- [x] **The user can add a new content creator by entering a name, url, or description and then it is displayed on the homepage**

The following **optional** features are implemented:

- [ ] Picocss is used to style HTML elements
- [x] The content creator items are displayed in a creative format, like cards instead of a list
- [x] An image of each content creator is shown on their content creator card

The following **additional** features are implemented:

* [x] Custom sunset-beach theme, a pastel color wash over a beach photo, and a peach content background
* [x] Gradient oval buttons with hover lift effects throughout the app
* [x] A wave divider between the banner and the content section
* [x] Creator cards display each creator's image as a darkened card background, with a hover lift and glow
* [x] A confirmation popup modal before deleting a creator, so nothing is deleted by accident
* [x] A smooth-scroll View All Creators button that glides the page down to the creator cards
* [x] Creators are sorted by ID so newly added ones appear at the end of the list
* [x] Autofill suggestions disabled on the add-creator form for a cleaner input experience
* [x] Creators are sorted by ID so they display in a consistent order, since Supabase doesn't guarantee row order by default

## Video Walkthrough

Here's a walkthrough of implemented required features:

<img src='walkthrough.gif' title='Video Walkthrough' width='' alt='Video Walkthrough' />

GIF created with [LiceCap](https://www.cockos.com/licecap/).

## Notes

A challenge was working through Supabase's redesigned dashboard with the new publishable-key setup, so finding the Project URL and API key took a bit of figuring out. I also learned that Supabase doesn't return rows in any guaranteed order by default, so I had to explicitly sort the creators by ID to get them to display consistently. Another challenge was getting more comfortable with React Router. It was the crux of the whole app, since understanding its concepts (routes, parameters, navigation) was what tied every page together and made the CRUD flow work.
Hero image by Recal Media on Unsplash.

## License

Copyright 2026 Kajol Parikh

Licensed under the Apache License, Version 2.0 (the "License"); you may not use this file except in compliance with the License. You may obtain a copy of the License at

> http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software distributed under the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied. See the License for the specific language governing permissions and limitations under the License.