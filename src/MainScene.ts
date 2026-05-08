import { Scene, Types, GameObjects, Math } from 'phaser';

export class MainScene extends Scene {
    player: Types.Physics.Arcade.SpriteWithDynamicBody;
    coin: Types.Physics.Arcade.SpriteWithDynamicBody;

    score: number;

    scoreText: GameObjects.Text;
    cursorKeys: Types.Input.Keyboard.CursorKeys;

    preload() {
        this.load.image('player', 'assets/player.png');
        this.load.image('coin', 'assets/coin.png');
    }
    create() {
        this.player = this.physics.add.sprite(100, 100, 'player');
        this.coin = this.physics.add.sprite(300, 300, 'coin');

        this.score = 0;
        let style = { font: '20px Arial', fill: '#fff' };
        this.scoreText = this.add.text(20, 20, 'score: ' + this.score, style);

        this.cursorKeys = this.input.keyboard.createCursorKeys();
    }
    update() {
        if (this.physics.overlap(this.player, this.coin)) {
            this.hit();
        }

        if (this.cursorKeys.right.isDown) {
            this.player.x += 3;
        } else if (this.cursorKeys.left.isDown) {
            this.player.x -= 3;
        }
        if (this.cursorKeys.down.isDown) {
            this.player.y += 3;
        } else if (this.cursorKeys.up.isDown) {
            this.player.y -= 3;
        }
    }

    hit() {
        this.coin.x = Math.Between(100, 600);
        this.coin.y = Math.Between(100, 300);

        this.score += 10;
        this.scoreText.setText('score: ' + this.score);

        this.tweens.add({
            targets: this.player,
            duration: 200,
            scaleX: this.player.scaleX*1.3,
            scaleY: this.player.scaleX*1.3,
        });
    }
}