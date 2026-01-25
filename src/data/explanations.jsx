export const explanations = {

    props: {
    title: "Props – Explanation",
    points: [
        "Props are used to pass data from parent component to child component.",
        "Props are read-only, child component cannot change them.",
        "Here, name is passed from the parent component to this component.",
        "Props help make components reusable.",
        "Any chan ge in parent data will re-render the child component."
    ]
  },

  useState: {
    title: "useState – Explanation",
    points: [
     "useState is used to store data that changes over time.",
     "count is the current state value.",
     "setCount is used to update the count value.",
     "Clicking + increases the count and updates the UI.",
     "Clicking - decreases the count and updates the UI.",
     "Every state change causes the component to re-render."
    ]
  },

  useEffect: {
    title: "useEffect – Explanation",
    points: [
        "useEffect runs when the component is mounted.",
        "It also runs when the value state changes.",
        "The dependency array [value] controls when useEffect executes.",
        "Clicking the Change button updates state and triggers useEffect.",
        "useEffect is commonly used for API calls and side effects."
    ]
  },

   useRef: {
    title: "useRef – Explanation",
    points: [
        "useRef is used to store a value that does not cause re-render when it changes.",
        "Here, inputRef is used to access the input DOM element directly.",
        "When we click Focus Input, the input gets focused without re-rendering the component.",
        "renderCount is also stored using useRef, so its value changes but UI does not re-render because of it.",
        "useState is used for name, so typing in input causes re-render."
    ]
  },


  useContext: {
    title: "useContext – Explanation",
    points: [
      "useContext is used to share data without passing props.",
      "Here, the name is stored in a context.",
      "UserProvider wraps the app and provides the name.",
      "useContext reads the name directly from context.",
      "No props are passed through intermediate components."
    ]
  },
  useReducer: {
  title: "useReducer – Explanation",
  points: [
    "useReducer is useful when we have more than one action on the same state.",
    "All the state update logic is written in one reducer function.",
    "Instead of updating state directly, we call dispatch.",
    "dispatch sends an action like INCREMENT or DECREMENT.",
    "The reducer checks the action type and updates the state.",
    "This makes state changes easy to understand and control."
  ]
},
customHook: {
  title: "Custom Hook – Explanation",
  points: [
    "A custom hook is a normal JavaScript function.",
    "It is used to share logic between components.",
    "The hook name always starts with 'use'.",
    "Here, counter logic is written inside useCounter.",
    "Components just use the hook and focus on UI.",
    "This avoids code duplication and keeps code clean."
  ]
},
useMemo: {
    title: "useMemo – Explanation",
    points: [
      "useMemo is used to avoid running heavy calculation on every render.",
      "The calculation runs only when the num value changes.",
      "When we click the Increase button, num changes and useMemo runs again.",
      "If some other state changes, this calculation will NOT run.",
      "useMemo stores the calculated result and reuses it.",
      "In real projects, this helps improve performance."
    ]
  },

  useCallback: {
    title: "useCallback – Explanation",
    points: [
        "useCallback is used to memoize a function.",
        "It returns the same function reference until dependencies change.",
        "Here, increment function is passed from parent to child component.",
        "React.memo prevents child re-render if props do not change.",
        "When Toggle Theme is clicked, parent re-renders but child does not.",
        "Without useCallback, a new function is created on every render."
    ]
  },
  virtualization: {
  title: "React Virtualization – Explanation",
  points: [
    "Here we create a large list of 1000 items inside the component.",
    "Rendering all 1000 items at once would increase DOM size and slow down the app.",
    "So we use virtualization to improve performance.",
    "We use the useVirtualizer hook from @tanstack/react-virtual.",
    "The parent container has a fixed height and is scrollable.",
    "useVirtualizer calculates which items are currently visible on the screen.",
    "Only those visible items are rendered in the DOM.",
    "Each row is positioned using absolute positioning and translateY.",
    "estimateSize defines the approximate height of each row.",
    "When we scroll, old items are removed and new visible items are rendered.",
    "This keeps the DOM small, improves performance, and makes scrolling smooth."
  ]
},
axios: {
  title: "Axios – Explanation",
  points: [
    "Here we use axios to call an external API.",
    "Here useEffect is used so the API is called when the page loads.",
    "Here axios.get() sends a GET request to the API URL.",
    "Here response.data contains the data returned from the API.",
    "Here we store the API data in users state using useState.",
    "Here loading state is used to show Loading text while data is fetching.",
    "Here we use map() to loop through users and print data on the UI.",
    "If API call fails, error is handled in catch block.",
    "This is a common way to fetch and display data in React."
  ]
},
reactQuery: {
  title: "React Query – Explanation",
  points: [
    "Here we use React Query to fetch data from API.",
    "useQuery automatically calls the API when the page loads.",
    "We do not need useEffect or useState for API data.",
    "React Query handles loading and error states automatically.",
    "Fetched data is cached and reused when we revisit the page.",
    "queryKey is used to identify and manage cached data.",
    "This makes API code simpler and cleaner."
  ]
},
formHandling: {
  title: "Form Handling – Explanation",
  points: [
    "Here we use useState to store form data.",
    "Here formData holds name and email values.",
    "Here handleChange updates state when user types.",
    "name attribute is used to identify input field.",
    "Here we use spread operator to update only one field.",
    "Here handleSubmit runs when form is submitted.",
    "e.preventDefault() stops page refresh.",
    "Finally, form data is used or sent to API."
  ]
}
};
