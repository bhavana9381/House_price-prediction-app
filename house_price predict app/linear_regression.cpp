#include <iostream>
#include <vector>
using namespace std;

class LinearRegression {
private:
    double m, c;
public:
    LinearRegression() : m(0), c(0) {}

    void fit(const vector<double>& x, const vector<double>& y) {
        int n = x.size();
        double sum_x=0, sum_y=0, sum_xy=0, sum_x2=0;
        for(int i=0; i<n; i++){
            sum_x += x[i];
            sum_y += y[i];
            sum_xy += x[i]*y[i];
            sum_x2 += x[i]*x[i];
        }
        m = (n*sum_xy - sum_x*sum_y) / (n*sum_x2 - sum_x*sum_x);
        c = (sum_y - m*sum_x) / n;
    }

    double predict(double x) { return m*x + c; }
};

int main() {
    int n;
    cin >> n;  // number of points
    vector<double> x(n), y(n);
    for(int i=0; i<n; i++) cin >> x[i] >> y[i];

    double testX;
    cin >> testX;

    LinearRegression model;
    model.fit(x,y);
    double prediction = model.predict(testX);

    cout << prediction << endl;  // send to Node.js
    return 0;
}
