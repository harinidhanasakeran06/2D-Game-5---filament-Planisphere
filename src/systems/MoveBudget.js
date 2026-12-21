export class MoveBudget {
    constructor(amount) {
        this.max = amount;
        this.left = amount;
    }

    spend() {
        if (this.left <= 0) {
            return false;
        }

        this.left--;
        return true;
    }

    refund(amount = 1) {
        this.left = Math.min(
            this.max,
            this.left + amount
        );
    }

    reset(amount = this.max) {
        this.max = amount;
        this.left = amount;
    }
}