# A5
## Authors
Names: Samantha Ramirez-Alejo

Emails: sramir15@uci.edu

Note: the README template uses the word "app" to mean the "website" OR "mobile app" you build for this project.
NOTE: Demo video under snap --> src --> assests might need to play in quicktime or finder to see it properly since it's a long video (1 min and a half)

## Project Basics
1. What framework(s) did you use?
   - Ionic framework along with native device resources(capcitor)


3. How can we run your app? Let us know any packages that need to be installed, what folder to start in, and either what file to open or what command(s) to run.
     This app was used through Xcode and tested on an iPhone connected to the computer. Prior to running the app make sure Node.js, npm, Ionic CLI, and Xcode are installed before running the app. Since this is a mobile app, it MUST be run in Xcode iOS due to Capacitor camera restrictions. The camera WILL NOT work if used in a browser

- Instructions
     -  CD into the snap folder
     -  Install the dependencies with npm install
     -  Ionic build && npx cap sync ios (builds app)
     -  npx cap open ios (opens Xcode)
     -  Command + R (to run or press play) (make sure to connect a device to the computer)
        -  When running, allow camera access 



5. How long, in hours, did it take you to complete this assignment?
   - Around 25 hours over the course of a week.



7. What online resources did you consult when completing this assignment? List specific URLs, and cite example queries given to any AI tools.
   - To understand viewing and loading saved photos
       - https://ionicframework.com/docs/react/your-first-app/saving-photos
       - https://developer.mozilla.org/en-US/docs/Web/API/HTMLCanvasElement/toDataURL
   - To understand sharing photos
       - https://capacitorjs.com/docs/v5/apis/share
   - To set up Capacitor
      - https://youtu.be/b8bq0pX4QWs?si=JCZqt0YGNOAXTqTC
   - To understand Ionic toast
      - https://ionicframework.com/docs/api/toast 
   - To understand ChangeDetectorRef
      - https://v17.angular.io/api/core/ChangeDetectorRef#markforcheck
    - Overall documentation for Ionic and Capacitor
      - https://capacitorjs.com/docs/v5/
      - https://ionicframework.com/docs/components
     


9. What classmates or other individuals did you consult as part of this assignment? What did you discuss?
    - None



## Requirements
### Overall
6. How many assignment points do you believe you completed (replace the *'s with your numbers)?

12/10
- 1/1 Styling
- 1/1 Re-used Component
- 1/1 Multiple pages
- 2/2 Interactivity
- 3/3 Advanced feature
- 2/2 Use of design/ accessibility principle (1 base + 1 bonus)
- 2/2 Overall compelling submission (1 base + 1 bonus)

### Part 1: Styling
7. In a couple of sentences, describe what **styling** you applied to your app to differentiate it from your framework's default components. Make sure to point out your colors, font, and other CSS property.
- Used and imported the Poppins font
- Customized almost all ionic ui componenets through different coloring (white background, black font color, pink when buttons are pressed, another shade of pink when buttons are disabled)
- Made sure items were aligned 
- My photobooth frames!! All were designed by me through Figma!

### Part 2: Basic features
In a couple of sentences each, describe your app's ...

8. re-usable components.
   - The nav-bar is used and displayed throughout my app. Use buttons, ion-header, and toolbar to display the album name on both pages, and reuse buttons. Also used ion-grid to display everything neatly. 



10. pages.
  - Snap page is where users select a frame, which opens up a modal. This modal / overlay is where users take a photo, choose order photos will appear, restart photos, restart order, and once finished, save frame. View Photos page shows all saved frames and the feature to share the frame with others. 


11. interactive feature(s).
  - Camera allows the user to take photos. Buttons allow to restart or take photos and also restart or make order of photos. Save button saves the photostrip, and the Share button allows users to share their photostrip.



### Part 3: Advanced feature
11. What advanced feature did your app implement? In **about a paragraph**, describe the feature, making sure to justify how it meaningfully impacts the user experience.
  - I used the Capacitor camera as my main advanced feature. It impacts the user experience since the plugin allows users to take photos and display how they would look on their chosen photostrip. Also allows users to share the photos in a saved album and interact with different frames!



### Part 4: Design & accessibility
12. In about a paragraph, describe the design or accessibility principle that your app demonstrates, making sure to justify both **WHY that principle mattered** to prioritize for your app specifically, and HOW that principle is demonstrated in your app's functionality.
  - The app prioritizes understandability and simple user flows. Each button has a label describing what it does, as well as updating text to keep users informed about how many photos have been taken. Also lots of error prevention allowing users to redo photo or photo order or simply exist out of the modal if they want to select another frame. Error prevention, understandability, and simple user flows are all key in reducing user error and providing a flawless experience. 
