// Advent 02 — Peace (12/6/26). Follows the teaching transcript "12-6-26 - Peace (Advent)":
//   Introduction → Outline
//   1. Jesus came to bring us peace with God (2 Corinthians 5:17–21) → discussion
//   2. Jesus came to bring us the peace of God (John 14:27) → conclusion → discussion
// Slide text is the transcript's wording; Scripture is the ESV, copied from esv.org.

const SERIES = require("../series");

const plan = SERIES.find((s) => s.number === "02");

// The thesis is said in the introduction, again in point 1 (with the line after it),
// and once more at the end.
const THESIS = "Jesus came to give you peace *with* God, so you can have the peace *of* God.";
const STANDING = "Peace *with* God is about your standing. Having the peace *of* God is about your heart.";

module.exports = {
	number: "02",

	build(deck) {
		// ── Introduction
		deck.section("Introduction");
		deck.cover();
		deck.scripture({
			book: "Luke",
			verses: "2:14",
			text: ["[14] “Glory to God in the highest,", "|and *on earth peace* among those with whom he is pleased!”"].join("\n"),
		});
		deck.statement({ text: THESIS });
		deck.sermonTitle(plan);
		deck.statement({ text: "As Christians, when we say we are celebrating Advent, that means we are beginning to shift our thinking to *the incomprehensible reality of Christmas.*" });
		deck.statement({ text: "That Jesus, eternal God the Son, took on humanity - like us in every way except without sin - and entered the world as a baby boy." });

		// ── Outline
		deck.section("Outline");
		deck.outline({
			points: [
				{ text: "Jesus came to bring us peace with God", ref: "2 Corinthians 5:17–21" },
				{ text: "Jesus came to bring us the peace of God", ref: "John 14:27" },
			],
		});

		// ── 1. Peace with God
		deck.section("1 · Peace with God");
		deck.statement({ text: "1. Jesus came to bring us peace *with* God", ref: "2 Corinthians 5:17–21" });
		deck.scripture({
			book: "2 Corinthians",
			verses: "5:17–21",
			text: "[17] Therefore, if anyone is in Christ, he is a new creation. The old has passed away; behold, the new has come. [18] All this is from God, who through Christ *reconciled* us to himself and gave us the ministry of reconciliation; [19] that is, in Christ God *was reconciling* the world to himself, not counting their trespasses against them, and entrusting to us the message of *reconciliation*. [20] Therefore, we are ambassadors for Christ, God making his appeal through us. We implore you on behalf of Christ, *be reconciled* to God. [21] For our sake he made him to be sin who knew no sin, so that in him we might become the righteousness of God.",
		});
		deck.statement({ text: "It means to bring together two that were at odds. To bring together two things that were apart.", notes: "What does that term “reconcile” mean?" });
		deck.scripture({ book: "Romans", verses: "5:1", text: "[1] Therefore, since we have been justified by faith, *we have peace with God* through our Lord Jesus Christ." });
		deck.scripture({
			book: "Romans",
			verses: "5:10",
			text: "[10] For if while we were *enemies* we were reconciled to God by the death of his Son, much more, now that we are reconciled, shall we be saved by his life.",
		});
		deck.statement({ text: "We are sinners, and because of our sin, we have been made separate from God, *and we need help.*" });
		deck.scripture({
			book: "Romans",
			verses: "5:10",
			text: "[10] For if while we were enemies we were *reconciled* to God *by the death of his Son*, much more, now that we are reconciled, shall we be saved by his life.",
			notes: "Aside after “reconciled to God”: how?",
		});
		deck.scripture({
			book: "Colossians",
			verses: "1:19–20",
			text: "[19] For in him all the fullness of God was pleased to dwell, [20] and through him *to reconcile* to himself all things, whether on earth or in heaven, *making peace* by the blood of his cross.",
			notes: "Transcript reads “in [Christ]” for “in him.”",
		});
		deck.statement({ text: "We have been reconciled to God, which means we have been made at peace with God *“by the blood of His cross”* *“through the death of His Son”*" });
		deck.statement({ text: "Jesus took on humanity so that we can have *peace with God* by faith in Him." });
		deck.scripture({
			book: "Luke",
			verses: "2:14",
			text: ["[14] “Glory to God in the highest,", "|and on earth peace *among those with whom he is pleased!*”"].join("\n"),
		});
		deck.statement({ text: THESIS });
		deck.statement({ text: STANDING });
		deck.scripture({
			book: "Isaiah",
			verses: "53:5",
			text: ["[5] But he was pierced for our transgressions;", "|he was crushed for our iniquities;", "upon him was the chastisement that *brought us peace*,", "|and with his wounds we are healed."].join("\n"),
		});
		deck.statement({ text: "Peace in the Christian faith comes from the foundation of *the peace we have with the holy God, in Christ*" });
		deck.discussion({
			label: "Discussion",
			questions: [
				{
					text: "Re-read 2 Corinthians 5:17–21.",
					sub: [
						"How would you explain the connection between reconciliation and peace with God?",
						"Re-read Romans 5:10. Paul says that before Christ we weren't neutral toward God, we were His enemies. Why do you think that is hard for people (even Christians!) to accept?",
					],
				},
				{
					text: 'Re-read Romans 5:1. Paul says we have peace with God "through our Lord Jesus Christ."',
					sub: ["What are some places our culture looks for peace apart from Christ? What about you personally?", "Why can't those things deliver the peace we are looking for?"],
				},
				'Re-read Luke 2:14. Why do you think the angels tied the birth of Jesus to "peace on earth"?',
			],
		});

		// ── 2. The peace of God
		deck.section("2 · The peace of God");
		deck.statement({ text: "2. Jesus came to bring us the peace *of* God", ref: "John 14:27" });
		deck.scripture({
			book: "John",
			verses: "14:27",
			text: "[27] Peace I leave with you; my peace I give to you. Not as the world gives do I give to you. *Let not your hearts be troubled, neither let them be afraid.*",
		});
		deck.statement({ text: "The peace that Jesus has in mind here is *personal peace.*" });
		deck.scripture({ book: "Romans", verses: "15:13", text: "[13] May the God of hope *fill you* with all joy and *peace* in believing…" });
		deck.scripture({ book: "Galatians", verses: "5:22", text: "[22] But the fruit of the Spirit is love, joy, *peace*…" });
		deck.statement({ text: "Not only is it personal peace, but this peace is also *otherworldly.*" });
		deck.scripture({
			book: "John",
			verses: "16:33",
			text: "[33] I have said these things to you, that *in me* you may have *peace*. In the world you will have tribulation. But take heart; I have overcome the world.”",
		});
		deck.statement({ text: "Biblical peace promises peace *when things are going poorly.*" });
		deck.scripture({
			book: "2 Thessalonians",
			verses: "3:16",
			text: "[16] …give you peace *at all times in every way.* …",
		});
		deck.scripture({
			book: "Isaiah",
			verses: "54:10",
			text: [
				"[10] For the mountains may depart",
				"|and the hills be removed,",
				"but my steadfast love shall not depart from you,",
				"|and *my covenant of peace shall not be removed*,”",
				"|says the LORD, who has compassion on you.",
			].join("\n"),
			notes: "The Arbuckle mountains moving to Tulsa.",
		});
		deck.statement({ text: "Biblical peace lasts; *worldly peace will pass.*" });
		deck.statement({ text: "How do I get this *unshakable peace?*" });
		deck.statement({ text: "In order to have the peace *of* God, you must have peace *with* God." });
		deck.statement({ text: "If you are lacking the peace of God, the first place you must begin is by examining yourself, and asking: *have I been made at peace with God?*" });
		deck.statement({ text: "Peace for the believer comes from *fleeing sin and pursuing peace.*" });
		deck.scripture({
			book: "2 Timothy",
			verses: "2:22",
			text: "[22] So *flee* youthful passions and *pursue* righteousness, faith, love, and *peace*, along with those who call on the Lord from a pure heart.",
		});
		deck.scripture({ book: "Hebrews", verses: "12:14", text: "[14] Strive for *peace* with everyone, and for the *holiness* without which no one will see the Lord." });
		deck.statement({ text: "To pursue holiness in your life will lead to *the peace of God in your life.*", notes: "Also 1 Tim. 6:11 (fleeing the love of money); Heb. 12:6, the Lord “disciplines those He loves.”" });
		deck.statement({ text: "Peace for the believer comes by *what you’re thinking about.*" });
		deck.scripture({
			book: "Philippians",
			verses: "4:7",
			text: "[7] And the peace of God, which surpasses all understanding, *will guard your hearts and your minds* in Christ Jesus.",
		});
		deck.scripture({
			book: "Philippians",
			verses: "4:8–9",
			text: "[8] Finally, brothers, whatever is true, whatever is honorable, whatever is just, whatever is pure, whatever is lovely, whatever is commendable, if there is any excellence, if there is anything worthy of praise, *think* about these things. [9] What you have learned and received and heard and seen in me—*practice* these things, and the God of peace will be with you.",
			notes: "Asides: “brothers [and sisters]”; before “think about these things”: what do I do with this, Paul?; before “the God of peace”: as a result.",
		});
		deck.statement({ text: "The Bible attaches the peace of God to thinking on the things of God in such a way that *your behavior changes!*" });
		deck.scripture({
			book: "Psalm",
			verses: "119:34",
			text: ["[34] Give me understanding, *that I may keep your law*", "|and observe it with my whole heart."].join("\n"),
		});
		deck.statement({ text: "We pray that we would understand the Word *so that* it could be made real in us." });
		deck.scripture({
			book: "Isaiah",
			verses: "26:3–4",
			text: ["[3] You keep him in perfect peace", "|*whose mind is stayed on you*,", "|because he trusts in you.", "[4] Trust in the LORD forever,", "|for the LORD GOD is an everlasting rock."].join("\n"),
		});
		deck.statement({ text: "Personal peace comes from *a mind fixed on the Lord!*" });
		deck.statement({ text: "So, how do we get the peace of God?" });
		deck.outline({
			points: [
				{ text: "We must be made at peace with God through faith in Christ" },
				{ text: "The peace of God comes by fleeing unrighteousness and pursuing peace" },
				{ text: "The peace of God comes by fixing our minds on the things of God" },
			],
		});

		// ── Conclusion
		deck.section("Conclusion");
		deck.statement({ text: "Peace in this life is being in the middle of all those things and *still being at peace in your heart.*" });
		deck.statement({ text: "That’s the peace Jesus came to give. *The peace of the nest in the storm.*" });
		deck.statement({ text: "*Peace is in a Person.*" });
		deck.statement({ text: THESIS });
		deck.discussion({
			label: "Discussion",
			questions: [
				'Re-read 2 Timothy 2:22. How are “fleeing youthful passions” and Godly “peace” connected?',
				'Re-read Isaiah 26:3. What is your mind "stayed" on during finals week? How could you fix it on the Lord?',
			],
		});
		deck.discussion({
			label: "Discussion",
			questions: [
				"Are you experiencing the peace of God right now? What can your table pray for you?",
				"Re-read Philippians 4:7. How would you define Paul’s “peace that surpasses all understanding”? Share a time you experienced it.",
				"Why do you think we discuss peace during Advent?",
			],
		});
		deck.nextWeek(SERIES, "02");
		// end on the series cover while groups talk
		deck.cover();
	},
};
