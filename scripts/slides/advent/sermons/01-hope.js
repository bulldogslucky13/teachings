// Advent 01 — Hope (11/29/26). Follows the teaching transcript "11/29/26 - Hope (Advent)":
//   Series introduction → Introduction → Outline
//   1. Christian hope is rooted in God (Romans 15:13a)
//   2. Christian hope is given by God (Romans 15:13b) → discussion
//   3. Christian hope is made beautiful through trial → conclusion → discussion
// Slide text is the transcript's wording; Scripture is the ESV, copied from esv.org.

const SERIES = require("../series");

const plan = SERIES.find((s) => s.number === "01");

const ROMANS_15_13 = "[13] May *the God of hope* fill you with all joy and peace in believing, so that by the power of the Holy Spirit you may abound in hope.";

module.exports = {
	number: "01",

	build(deck) {
		// ── Series introduction
		deck.section("Series introduction");
		deck.cover();
		deck.statement({ text: "What is Advent?" });
		deck.statement({ text: "Our English term, Advent, comes from the Latin term *adventus* which means “coming”, or “arrival.”" });
		deck.statement({ text: "As Christians, when we say we are celebrating Advent, that means *we are beginning to shift our thinking to the wonderful mystery of Christmas.*" });
		deck.statement({ text: "But it should not be the *reason* for your season." });
		deck.statement({ text: "American Christmas has largely lost Christ." });
		deck.quote({
			text: "The Almighty appeared on earth as a helpless human baby, needing to be fed and changed and taught to talk like any other child. The more you think about it, the more staggering it gets. Nothing in fiction is so fantastic as this truth of the Incarnation.",
			attribution: "J. I. Packer",
		});
		deck.quote({
			text: "The Christmas message is that there is hope for a ruined humanity—hope of pardon, hope of peace with God, hope of glory—because at the Father’s will Jesus became poor, and was born in a stable so that thirty years later He might hang on a cross.",
			attribution: "J. I. Packer",
			notes: "Aside after “Jesus became poor”: by that, he means it how Paul means it in Phil. 2:7 — emptied Himself of the glory due to Him by becoming a human.",
		});
		deck.statement({ text: "May your Advent be focused on the reason for the season - *the birth of your Savior.*" });
		deck.statement({ text: "Four amazing blessings that have been given to Christians as a result of Jesus’ life, death and resurrection. These four blessings are: *hope, peace, joy and love.*" });
		deck.sermonTitle(plan);

		// ── Introduction
		deck.section("Introduction");
		deck.statement({ text: "What is hope?" });
		deck.statement({ text: "False hope isn’t Christian hope" });
		deck.statement({ text: "We hope in something sure. Our hope is in the promises we have from our faithful God who has demonstrated time and time again He will deliver on His promises" });
		deck.statement({ text: "Christian hope is rooted on the grounds of the nature of our God." });
		deck.statement({ text: "Hopeless\nFalse hope\n*True hope*" });
		deck.statement({ text: "Hope that will not be put to shame." });
		deck.statement({ text: "In Christ, you have a hope unlike anything the world can offer." });

		// ── Outline
		deck.section("Outline");
		deck.outline({
			points: [
				{ text: "Christian hope is rooted in God", ref: "Romans 15:13a" },
				{ text: "Christian hope is given by God", ref: "Romans 15:13b" },
				{ text: "Christian hope is made beautiful through trial", ref: "Romans 8:28-30, 2 Corinthians 1:8-10, 2 Corinthians 4:17" },
			],
		});

		// ── 1. Rooted in God
		deck.section("1 · Rooted in God");
		deck.statement({ text: "1. Christian hope is rooted in God", ref: "Romans 15:13a" });
		deck.scripture({ book: "Romans", verses: "15:13", text: ROMANS_15_13 });
		deck.scripture({
			book: "Psalm",
			verses: "43:5",
			text: ["[5] Why are you cast down, O my soul,", "|and why are you in turmoil within me?", "*Hope in God*; for I shall again praise him,", "|my salvation and my God."].join("\n"),
		});
		deck.statement({ text: "Rather, the Psalmist says we take those emotions and turn our gaze to God, and *hope in Him.*" });
		deck.scripture({
			book: "Psalm",
			verses: "78:5–7",
			text: [
				"[5] He established a testimony in Jacob",
				"|and appointed a law in Israel,",
				"which he commanded our fathers",
				"|to teach to their children,",
				"[6] that the next generation might know them,",
				"|the children yet unborn,",
				"and arise and tell them to their children,",
				"|[7] *so that they should set their hope in God*",
				"and not forget the works of God,",
				"|but keep his commandments;",
			].join("\n"),
		});
		deck.scripture({
			book: "Psalm",
			verses: "25:5",
			text: ["[5] Lead me in your truth and teach me,", "|for you are the God of my salvation;", "|for you *I wait* all the day long."].join("\n"),
			notes: "“I wait” — or “I hope.”",
		});
		deck.statement({ text: "Yahweh is the God of hope. And His people have always hoped in Him." });

		// ── 2. Given by God
		deck.section("2 · Given by God");
		deck.statement({ text: "2. Christian hope is given by God", ref: "Romans 15:13b" });
		deck.scripture({
			book: "Romans",
			verses: "15:13",
			text: "[13] May the God of hope *fill you* with all joy and peace in believing, so that *by the power of the Holy Spirit* you may abound in *hope*.",
		});
		deck.statement({ text: "This is good news for us, because if it is something we are lacking in, *we can pray for it!*" });
		deck.discussion({
			label: "Discussion",
			questions: [
				{ text: "What does it mean that God is a God of hope?", sub: ["Why is that good news for us?"] },
				{ text: "Romans 15:13 shows a connection between joy, peace, and hope.", sub: ["How would you explain that connection?"] },
				"Have you ever struggled with finding hope during a trial or a season of your life? Were there any scriptural promises that helped you feel hopeful during this time?",
			],
		});

		// ── 3. Made beautiful through trial
		deck.section("3 · Made beautiful through trial");
		deck.statement({ text: "3. Christian hope is made beautiful through trial", ref: "Romans 8:28-30, 2 Corinthians 1:8-10, 2 Corinthians 4:17" });
		deck.scripture({
			book: "Romans",
			verses: "8:28–30",
			text: "[28] And we know that for those who love God *all things work together for good*, for those who are called according to his purpose. [29] For those whom he foreknew he also predestined to be conformed to the image of his Son, in order that he might be the firstborn among many brothers. [30] And those whom he predestined he also called, and those whom he called he also justified, and those whom he justified he also glorified.",
		});
		deck.statement({ text: "This is the man who says here all things are working together for good for those who love God!" });
		deck.scripture({
			book: "Romans",
			verses: "8:29",
			text: "[29] For those whom he foreknew he also predestined *to be conformed to the image of his Son*, in order that he might be the firstborn among many brothers.",
		});
		deck.statement({ text: "It’s about finding hope amidst the suffering that may or may not end in this life" });
		deck.scripture({ book: "Luke", verses: "22:42", text: "[42] saying, “Father, if you are willing, remove this cup from me. Nevertheless, *not my will, but yours, be done.*”" });
		deck.scripture({
			book: "2 Corinthians",
			verses: "1:8–9a",
			text: "[8] For we do not want you to be unaware, brothers, of the affliction we experienced in Asia. For we were so utterly burdened beyond our strength that we despaired of life itself. [9] Indeed, we felt that we had received the sentence of death.",
		});
		deck.statement({ text: "The enemy meant to use them to destroy our faith, but God uses them to make us look more like Christ." });
		deck.scripture({
			book: "2 Corinthians",
			verses: "1:9b–10",
			text: "But that was to make us rely not on ourselves but on God who raises the dead. [10] He delivered us from such a deadly peril, and he will deliver us. *On him we have set our hope* that he will deliver us again.",
		});
		deck.statement({ text: "In the midst of the trial, the Lord was teaching him to depend on Him, who was ultimately the only one able to save Paul from his suffering." });
		deck.scripture({ book: "2 Corinthians", verses: "4:17", text: "[17] For this *light momentary affliction* is preparing for us an eternal weight of glory beyond all comparison," });
		deck.statement({ text: "But remember that *even if that is true* it is light and momentary compared to eternity." });
		deck.statement({ text: "This is how we, too, can find hope amidst our suffering. It is temporary, and it will have eternal effects for us." });

		// ── Conclusion
		deck.section("Conclusion");
		deck.quote({
			text: "The strong hope of the believer is not that we will escape ‘bad things’ in the course of our lives, but that God will transform every one of our hardships into an instrument of his mercy to do us good.",
			attribution: "Joni Eareckson Tada",
		});
		deck.quote({
			text: "We should neither court suffering nor complain about it. Instead, we should see it as one of the means God chooses to employ in order to make us increasingly useful to our Master.",
			attribution: "Alistair Begg",
		});
		deck.discussion({
			label: "Discussion",
			questions: [
				"How does Romans 8:28 differ from the way the world thinks about suffering?",
				"Reread second Corinthians 1:8-10. How does hope in this passage encourage you as you think about suffering and trials in your life?",
				"Share about a time that you (or someone you know!) has had biblical hope through suffering in your life.",
				"When you say you hope in God, what does that mean to you (removing trials in your life, making you look more like Christ, hope for the future?)",
				"Why do you think we discuss hope during Advent?",
			],
		});
		deck.nextWeek(SERIES, "01");
		// end on the series cover while groups talk
		deck.cover();
	},
};
