# Web Development Project 4 - Veni Vici

Submitted by: **Sabid Mahmud**

This web app: **A Pokemon discovery app that fetches one random Pokemon at a time from PokeAPI and lets users ban attributes from future results.**

Time spent: **3** hours spent in total

## Required Features

The following **required** functionality is completed:

- [x] **Application features a Discover button that creates a new API fetch request on click and displays at least three attributes and an image obtained from the returned JSON data**
  - [x] The app fetches random Pokemon from PokeAPI when Discover is clicked
  - [x] The displayed attributes are consistent across API calls: name, type, ability, height, weight, and base XP
  - [x] A single API result is shown at a time
  - [x] Each result includes an image that matches the displayed Pokemon
- [x] **API call response results appear random to the user**
  - [x] Each request chooses a random Pokemon ID from the current PokeAPI range
- [x] **Clicking on a displayed value for one attribute adds it to a displayed ban list**
  - [x] Attribute values are clickable
  - [x] Clicking an attribute immediately adds it to the ban list
  - [x] Clicking an item in the ban list immediately removes it from the ban list
- [x] **Attributes on the ban list prevent further images/API results with that attribute from being displayed**
  - [x] New API results are checked against banned names, types, abilities, height, and weight before display

## Stretch Features

The following **stretch** features are implemented:

- [x] Multiple types of attributes are clickable and can be added to the ban list
- [x] Users can see a stored history of their previously viewed items from this session
- [x] A dedicated section of the application displays previous images and attributes seen before
- [x] Each time the API call button is clicked, the history updates with the newest API result

## Video Walkthrough

Here's a walkthrough of implemented user stories:

https://imgur.com/a/LKK9VoL

## Notes

- The app retries random API calls when a fetched Pokemon matches the ban list, so heavily banned lists may take a few attempts.
- PokeAPI does not require an API key, which keeps the project easy to run locally.

## License

    Copyright 2026 Sabid Mahmud

    Licensed under the Apache License, Version 2.0 (the "License");
    you may not use this file except in compliance with the License.
    You may obtain a copy of the License at

        http://www.apache.org/licenses/LICENSE-2.0

    Unless required by applicable law or agreed to in writing, software
    distributed under the License is distributed on an "AS IS" BASIS,
    WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
    See the License for the specific language governing permissions and
    limitations under the License.
