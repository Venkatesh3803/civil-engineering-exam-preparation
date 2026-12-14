/* ============================================================
   CLIENT ENTRY — loads the Structura engine in the original
   script order. The migrated modules assign window globals
   (SYLLABUS, FORMULAS, SOM01..08, Store, UI, Scenes, Charts,
   ViewDashboard, ViewSubject, ViewTopic, ViewFormulas,
   ViewPractice, ViewNotes, App) exactly as before.
   ============================================================ */
import "@/lib/data/syllabus.js";
import "@/lib/data/formulas.js";
import "@/lib/topics/som01-content.js";
import "@/lib/topics/som01-problems.js";
import "@/lib/topics/som01-quiz.js";
import "@/lib/topics/som02-content.js";
import "@/lib/topics/som02-problems.js";
import "@/lib/topics/som02-quiz.js";
import "@/lib/topics/som03-content.js";
import "@/lib/topics/som03-problems.js";
import "@/lib/topics/som03-quiz.js";
import "@/lib/topics/som04-content.js";
import "@/lib/topics/som04-problems.js";
import "@/lib/topics/som04-quiz.js";
import "@/lib/topics/som05-content.js";
import "@/lib/topics/som05-problems.js";
import "@/lib/topics/som05-quiz.js";
import "@/lib/topics/som06-content.js";
import "@/lib/topics/som06-problems.js";
import "@/lib/topics/som06-quiz.js";
import "@/lib/topics/som07-content.js";
import "@/lib/topics/som07-problems.js";
import "@/lib/topics/som07-quiz.js";
import "@/lib/topics/som08-content.js";
import "@/lib/topics/som08-problems.js";
import "@/lib/topics/som08-quiz.js";
import "@/lib/data/registry.js";
import "@/lib/core/store.js";
import "@/lib/core/ui.js";
import "@/lib/viz/scenes.js";
import "@/lib/viz/charts.js";
import "@/lib/views/dashboard.js";
import "@/lib/views/subject.js";
import "@/lib/views/topic.js";
import "@/lib/views/library.js";
import "@/lib/core/app.js";
