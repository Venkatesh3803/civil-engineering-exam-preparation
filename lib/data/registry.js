/* ============================================================
   TOPIC REGISTRY
   Maps topic ids to their content and quiz modules. Loaded after
   all topic scripts and before the views, so the views never need
   to know which globals exist.
   ============================================================ */

window.CONTENTS = window.CONTENTS || {};
window.QUIZZES = window.QUIZZES || {};

(function () {
  const map = [
    ["som-01", window.SOM01, window.QUIZ_SOM01],
    ["som-02", window.SOM02, window.QUIZ_SOM02],
    ["som-03", window.SOM03, window.QUIZ_SOM03],
    ["som-04", window.SOM04, window.QUIZ_SOM04]
  ];
  map.forEach(([id, content, quiz]) => {
    if (content) window.CONTENTS[id] = content;
    if (quiz) window.QUIZZES[id] = quiz;
  });
})();

window.getTopicContent = function (id) {
  return (window.CONTENTS && window.CONTENTS[id]) || null;
};

window.getTopicQuiz = function (id) {
  return (window.QUIZZES && window.QUIZZES[id]) || null;
};

/* Topics that are published and have both content and a quiz. */
window.availableTopics = function (subjectId) {
  return SYLLABUS.allTopics(subjectId || "som").filter(t =>
    t.status === "available" && getTopicContent(t.id) && getTopicQuiz(t.id)
  );
};
