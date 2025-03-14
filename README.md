# WEB102 Unit 4: Project 4 - Veni Vici!
Submitted by: **James Levi**

**Veni Vici!** is a React web application that mimics StumbleUpon by displaying random dog breeds with details like breed, origin, and temperament. Users can browse through random dog entries, each showing an image and key details. Each attribute is displayed as a clickable button, allowing users to instantly add unwanted attributes to a ban list, which is displayed on the right side of the screen. On the left side, a history section shows previously viewed dogs along with their image and attributes for reference. The app ensures each displayed result is unique and filtered based on the user's preferences, creating a personalized discovery experience.

Time spent: **8 hours** in total

---

## Required Features

The following **required** functionality is implemented:

* [x] Clicking a button creates a new API fetch request and displays at least three attributes from the returned JSON data.
* [x] Only one item/API call is viewable at a time.
* [x] API calls appear random to the user.
* [x] At least one image is displayed per API call.
* [x] Clicking on a displayed value for one attribute adds it to a displayed ban list.
* [x] Attributes on the ban list prevent further images/API results with that attribute from being displayed.

---

## Optional Features

The following **optional** features are implemented:

* [x] Multiple types of attributes can be added to the ban list.
* [x] Users can see a stored history of their previously viewed items from this session.

---

## Video Walkthrough

Here's a walkthrough of the implemented features:

<img src='./public/preview.gif' title='Video Walkthrough' width='' alt='Video Walkthrough' />  

GIF created with **Kap** for macOS.

---

## Notes

Challenges encountered while building the app:
- Integrating **TheDogAPI** required careful handling of asynchronous requests using async/await.
- Constructing a dynamic query string with multiple parameters and ensuring default values were set when inputs were missing required some careful input validation.
- Managing state across multiple components (ban list, current dog display, and history) deepened my understanding of React hooks and component communication.
- Implementing a responsive design with Flexbox for both the item display and the history section helped enhance the user interface.
- Handling error states from the API, such as when no data is returned, ensured a better user experience with appropriate feedback.

This project enhanced my skills in React, particularly in handling asynchronous API calls, managing dynamic state, and creating reusable components. The lab also provided valuable insights into integrating third-party APIs and improving UI/UX through conditional rendering and Flexbox-based layouts.

---

## License

    Copyright 2025 James Levi

    Licensed under the Apache License, Version 2.0 (the "License");
    you may not use this file except in compliance with the License.
    You may obtain a copy of the License at

        http://www.apache.org/licenses/LICENSE-2.0

    Unless required by applicable law or agreed to in writing, software
    distributed under the License is distributed on an "AS IS" BASIS,
    WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
    See the License for the specific language governing permissions and
    limitations under the License.