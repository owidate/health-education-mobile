import 'package:flutter/material.dart';

void main() => runApp(const MaterialApp(home: Quiz()));

const questions = [
  ('How many chambers does the human heart have?', ['2', '3', '4'], 2),
  ('Which gas do plants absorb?', ['Carbon dioxide', 'Oxygen', 'Helium'], 0),
  ('What is 7 x 8?', ['54', '56', '64'], 1),
];

class Quiz extends StatefulWidget {
  const Quiz({super.key});
  @override
  State<Quiz> createState() => _QuizState();
}

class _QuizState extends State<Quiz> {
  int index = 0, score = 0;

  @override
  Widget build(BuildContext context) {
    final done = index == questions.length;
    return Scaffold(
      appBar: AppBar(title: const Text('Quiz')),
      body: Center(
        child: Column(mainAxisSize: MainAxisSize.min, children: [
          Text(done ? 'Score: $score / ${questions.length}' : questions[index].$1),
          if (!done)
            for (final (i, option) in questions[index].$2.indexed)
              TextButton(
                onPressed: () => setState(() {
                  if (i == questions[index].$3) score++;
                  index++;
                }),
                child: Text(option),
              ),
          if (done)
            FilledButton(
              onPressed: () => setState(() => index = score = 0),
              child: const Text('Restart'),
            ),
        ]),
      ),
    );
  }
}
