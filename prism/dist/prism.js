(() => {
  // node_modules/wtc-math/dist/Vec3-CTZjJltg.js
  var e = 180 / Math.PI;
  var t = function(t2) {
    return t2 * e;
  };
  var n = function(t2) {
    return t2 / e;
  };
  var r = [
    0,
    0,
    0,
    0
  ];
  var i = [
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0
  ];
  var a = [
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0
  ];
  var o = function(e11) {
    if (Array.isArray(e11)) return e11;
    if ("a22" in e11 && !("a23" in e11)) {
      let t2 = e11;
      return r[0] = t2.a11, r[1] = t2.a12, r[2] = t2.a21, r[3] = t2.a22, r;
    }
    return e11.array;
  };
  var s = function(e11) {
    if (Array.isArray(e11)) return e11;
    if ("a33" in e11 && !("a44" in e11)) {
      let t2 = e11;
      return i[0] = t2.a11, i[1] = t2.a12, i[2] = t2.a13, i[3] = t2.a21, i[4] = t2.a22, i[5] = t2.a23, i[6] = t2.a31, i[7] = t2.a32, i[8] = t2.a33, i;
    }
    return e11.array;
  };
  var c = function(e11) {
    if (Array.isArray(e11)) return e11;
    if ("a44" in e11) {
      let t2 = e11;
      return a[0] = t2.a11, a[1] = t2.a12, a[2] = t2.a13, a[3] = t2.a14, a[4] = t2.a21, a[5] = t2.a22, a[6] = t2.a23, a[7] = t2.a24, a[8] = t2.a31, a[9] = t2.a32, a[10] = t2.a33, a[11] = t2.a34, a[12] = t2.a41, a[13] = t2.a42, a[14] = t2.a43, a[15] = t2.a44, a;
    }
    return e11.array;
  };
  var l = class e2 {
    constructor(...e11) {
      this.reset(...e11);
    }
    reset(...e11) {
      let [t2, n2] = e11;
      return isNaN(t2) && (t2 = 0), isNaN(n2) && (n2 = 0), this.x = t2, this.y = n2, this;
    }
    resetToVector(e11) {
      return Array.isArray(e11) ? this.reset(e11[0], e11[1]) : (this.x = e11.x, this.y = e11.y, this);
    }
    clone() {
      return new e2(this.x, this.y);
    }
    add(e11) {
      return this.x += e11.x, this.y += e11.y, this;
    }
    addNew(e11) {
      return this.clone().add(e11);
    }
    addScalar(e11) {
      return e11 ||= 0, this.x += e11, this.y += e11, this;
    }
    addScalarNew(e11) {
      return this.clone().addScalar(e11);
    }
    subtract(e11) {
      return this.x -= e11.x, this.y -= e11.y, this;
    }
    subtractNew(e11) {
      return this.clone().subtract(e11);
    }
    subtractScalar(e11) {
      return e11 ||= 0, this.x -= e11, this.y -= e11, this;
    }
    subtractScalarNew(e11) {
      return this.clone().subtractScalar(e11);
    }
    divide(e11) {
      return e11.x === 0 ? this.x = 0 : this.x /= e11.x, e11.y === 0 ? this.y = 0 : this.y /= e11.y, this;
    }
    divideNew(e11) {
      return this.clone().divide(e11);
    }
    divideScalar(e11) {
      return e11 ||= 0, e11 === 0 ? (this.x = 0, this.y = 0) : (this.x /= e11, this.y /= e11), this;
    }
    divideScalarNew(e11) {
      return this.clone().divideScalar(e11);
    }
    multiply(e11) {
      return this.x *= e11.x, this.y *= e11.y, this;
    }
    multiplyNew(e11) {
      return this.clone().multiply(e11);
    }
    multiplyScalar(e11) {
      return e11 ||= 0, this.x *= e11, this.y *= e11, this;
    }
    multiplyScalarNew(e11) {
      return this.clone().multiplyScalar(e11);
    }
    scale(e11) {
      return this.multiplyScalar(e11);
    }
    scaleNew(e11) {
      return this.multiplyScalarNew(e11);
    }
    rotate(e11) {
      var t2 = this.x * Math.cos(e11) - this.y * Math.sin(e11), n2 = this.x * Math.sin(e11) + this.y * Math.cos(e11);
      return this.x = t2, this.y = n2, this;
    }
    rotateNew(e11) {
      return this.clone().rotate(e11);
    }
    rotateDeg(e11) {
      return this.rotate(n(e11));
    }
    rotateDegNew(e11) {
      return this.rotateNew(n(e11));
    }
    rotateBy(e11) {
      return this.rotate(e11);
    }
    rotateByNew(e11) {
      return this.rotateNew(e11);
    }
    rotateDegBy(e11) {
      return this.rotateDeg(e11);
    }
    rotateDegByNew(e11) {
      return this.rotateDegNew(e11);
    }
    rotateTo(e11) {
      return this.rotate(e11 - this.angle);
    }
    rotateToNew(e11) {
      return this.clone().rotateTo(e11);
    }
    rotateToDeg(e11) {
      return this.rotateTo(n(e11));
    }
    rotateToDegNew(e11) {
      return this.rotateToNew(n(e11));
    }
    negate() {
      return this.multiplyScalar(-1);
    }
    negateNew() {
      return this.multiplyScalarNew(-1);
    }
    inverse() {
      return this.x = this.x === 0 ? 0 : 1 / this.x, this.y = this.y === 0 ? 0 : 1 / this.y, this;
    }
    inverseNew() {
      return this.clone().inverse();
    }
    normalise() {
      return this.divideScalar(this.length);
    }
    normaliseNew() {
      return this.divideScalarNew(this.length);
    }
    distance(e11) {
      let t2 = this.x - e11.x || 0, n2 = this.y - e11.y || 0;
      return Math.sqrt(t2 * t2 + n2 * n2);
    }
    distanceX(e11) {
      return this.x - e11.x;
    }
    distanceY(e11) {
      return this.y - e11.y;
    }
    dot(e11) {
      return this.x * e11.x + this.y * e11.y;
    }
    det(e11) {
      return this.x * e11.y - this.y * e11.x;
    }
    slopeBetween(e11) {
      return (e11.y - this.y) / (e11.x - this.x);
    }
    cross(e11) {
      return this.x * e11.y - this.y * e11.x;
    }
    ceil() {
      return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this;
    }
    ceilNew() {
      return this.clone().ceil();
    }
    floor() {
      return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this;
    }
    floorNew() {
      return this.clone().floor();
    }
    round() {
      return this.x = Math.round(this.x), this.y = Math.round(this.y), this;
    }
    roundNew() {
      return this.clone().round();
    }
    mod(e11) {
      return this.x %= e11.x, this.y %= e11.y, this;
    }
    modNew(e11) {
      return this.clone().mod(e11);
    }
    fract() {
      return this.x -= Math.floor(this.x), this.y -= Math.floor(this.y), this;
    }
    fractNew() {
      return this.clone().fract();
    }
    transformByMat2(e11) {
      let t2 = o(e11), n2 = this.x, r4 = this.y;
      return this.x = t2[0] * n2 + t2[2] * r4, this.y = t2[1] * n2 + t2[3] * r4, this;
    }
    transformByMat2New(e11) {
      return this.clone().transformByMat2(e11);
    }
    transformByMat3(e11) {
      let t2 = s(e11), n2 = this.x, r4 = this.y;
      return this.x = t2[0] * n2 + t2[3] * r4 + t2[6], this.y = t2[1] * n2 + t2[4] * r4 + t2[7], this;
    }
    transformByMat3New(e11) {
      return this.clone().transformByMat3(e11);
    }
    lerp(e11, t2) {
      return this.x += t2 * (e11.x - this.x), this.y += t2 * (e11.y - this.y), this;
    }
    lerpNew(e11, t2) {
      return this.clone().lerp(e11, t2);
    }
    toArray(e11, t2 = 0) {
      return e11[t2] = this.x, e11[t2 + 1] = this.y, e11;
    }
    #e = 0;
    set x(e11) {
      if (typeof e11 == "number") this.#e = e11 || 0;
      else throw TypeError("X should be a number");
    }
    get x() {
      return this.#e || 0;
    }
    #t = 0;
    set y(e11) {
      if (typeof e11 == "number") this.#t = e11 || 0;
      else throw TypeError("Y should be a number");
    }
    get y() {
      return this.#t || 0;
    }
    set lengthSquared(e11) {
      if (typeof e11 == "number") {
        let t2 = this.lengthSquared;
        t2 > 0 && this.multiplyScalar(Math.sqrt(e11 / t2));
      } else throw TypeError("length should be a number");
    }
    get lengthSquared() {
      return this.x * this.x + this.y * this.y;
    }
    set length(e11) {
      if (typeof e11 == "number") {
        let t2 = this.length;
        t2 > 0 && this.multiplyScalar(e11 / t2);
      } else throw TypeError("length should be a number");
    }
    get length() {
      return Math.sqrt(this.lengthSquared);
    }
    set angle(e11) {
      if (typeof e11 == "number") this.rotateTo(e11);
      else throw TypeError("angle should be a number");
    }
    get angle() {
      return Math.atan2(this.y, this.x);
    }
    set angleInDegrees(e11) {
      if (typeof e11 == "number") this.rotateToDeg(e11);
      else throw TypeError("angle should be a number");
    }
    get angleInDegrees() {
      return t(Math.atan2(this.y, this.x));
    }
    set width(e11) {
      this.x = e11;
    }
    get width() {
      return this.x;
    }
    set height(e11) {
      this.y = e11;
    }
    get height() {
      return this.y;
    }
    get area() {
      return this.x * this.y;
    }
    set slope(e11) {
      if (!isNaN(e11)) {
        let t2 = Math.atan(e11);
        this.angle = this.x < 0 ? t2 + Math.PI : t2;
      }
    }
    get slope() {
      return this.y / this.x;
    }
    get array() {
      return [this.x, this.y];
    }
    get xy() {
      return new e2(this.x, this.y);
    }
    set xy(t2) {
      if (t2 instanceof e2) this.resetToVector(t2);
      else if (t2 instanceof Array && t2.length >= 2) this.reset(t2[0], t2[1]);
      else throw Error("input should be of type Vector");
    }
    get yx() {
      return new e2(this.y, this.x);
    }
    set yx(t2) {
      this.xy = e2.interpolate(t2).yx;
    }
    get xx() {
      return new e2(this.x, this.x);
    }
    set xx(t2) {
      this.x = e2.interpolate(t2).x;
    }
    get yy() {
      return new e2(this.y, this.y);
    }
    set yy(t2) {
      this.y = e2.interpolate(t2).x;
    }
    static interpolate(t2) {
      if (typeof t2 == "number") {
        if (isNaN(t2)) throw Error("The passed interpolant could not be parsed into a vec2");
        return new e2(t2, t2);
      } else if (typeof t2 == "string") {
        let n2 = t2.split(","), r4 = Number(n2[0]), i2 = Number(n2[1]);
        if (n2.length >= 2 && !isNaN(r4) && !isNaN(i2)) return new e2(r4, i2);
        throw Error("The passed interpolant could not be parsed into a vec2");
      } else if (Array.isArray(t2) && t2.length >= 2) return new e2(t2[0], t2[1]);
      else {
        let n2 = t2;
        return new e2(n2.x, n2.y);
      }
    }
    static lerp(t2, n2, r4) {
      return new e2(t2.x + r4 * (n2.x - t2.x), t2.y + r4 * (n2.y - t2.y));
    }
    static getAngle(e11, t2) {
      let n2 = e11.lengthSquared;
      n2 > 0 && (n2 = 1 / Math.sqrt(n2));
      let r4 = t2.lengthSquared;
      r4 > 0 && (r4 = 1 / Math.sqrt(r4));
      let i2 = (e11.x * t2.x + e11.y * t2.y) * n2 * r4;
      return i2 > 1 ? 0 : i2 < -1 ? Math.PI : Math.acos(i2);
    }
    [Symbol.iterator]() {
      return this.array[Symbol.iterator]();
    }
  };
  var u = class e3 {
    constructor(...e11) {
      this.reset(...e11);
    }
    reset(...e11) {
      let [t2, n2, r4] = e11;
      return isNaN(t2) && (t2 = 0), isNaN(n2) && (n2 = 0), isNaN(r4) && (r4 = 0), this.x = t2, this.y = n2, this.z = r4, this;
    }
    resetToVector(e11) {
      return Array.isArray(e11) ? this.reset(e11[0], e11[1], e11[2]) : (typeof e11 == "object" && e11 && (this.x = e11.x, this.y = e11.y, this.z = e11.z), this);
    }
    clone() {
      return new e3(this.x, this.y, this.z);
    }
    add(e11) {
      return this.x += e11.x, this.y += e11.y, this.z += e11.z, this;
    }
    addNew(e11) {
      return this.clone().add(e11);
    }
    addScalar(e11) {
      return e11 ||= 0, this.x += e11, this.y += e11, this.z += e11, this;
    }
    addScalarNew(e11) {
      return this.clone().addScalar(e11);
    }
    subtract(e11) {
      return this.x -= e11.x, this.y -= e11.y, this.z -= e11.z, this;
    }
    subtractNew(e11) {
      return this.clone().subtract(e11);
    }
    subtractScalar(e11) {
      return e11 ||= 0, this.x -= e11, this.y -= e11, this.z -= e11, this;
    }
    subtractScalarNew(e11) {
      return this.clone().subtractScalar(e11);
    }
    divide(e11) {
      return e11.x === 0 ? this.x = 0 : this.x /= e11.x, e11.y === 0 ? this.y = 0 : this.y /= e11.y, e11.z === 0 ? this.z = 0 : this.z /= e11.z, this;
    }
    divideNew(e11) {
      return this.clone().divide(e11);
    }
    divideScalar(e11) {
      return e11 ||= 0, e11 === 0 ? (this.x = 0, this.y = 0, this.z = 0) : (this.x /= e11, this.y /= e11, this.z /= e11), this;
    }
    divideScalarNew(e11) {
      return this.clone().divideScalar(e11);
    }
    multiply(e11) {
      return this.x *= e11.x, this.y *= e11.y, this.z *= e11.z, this;
    }
    multiplyNew(e11) {
      return this.clone().multiply(e11);
    }
    multiplyScalar(e11) {
      return e11 ||= 0, this.x *= e11, this.y *= e11, this.z *= e11, this;
    }
    multiplyScalarNew(e11) {
      return this.clone().multiplyScalar(e11);
    }
    scale(e11) {
      return this.multiplyScalar(e11);
    }
    scaleNew(e11) {
      return this.multiplyScalarNew(e11);
    }
    rotateX(e11, t2) {
      let n2 = Math.sin(t2), r4 = Math.cos(t2), i2 = this.y - e11.y || 0, a2 = this.z - e11.z || 0;
      return this.y = i2 * r4 - a2 * n2 + e11.y, this.z = i2 * n2 + a2 * r4 + e11.z, this;
    }
    rotateXNew(e11, t2) {
      return this.clone().rotateX(e11, t2);
    }
    rotateY(e11, t2) {
      let n2 = Math.sin(t2), r4 = Math.cos(t2), i2 = this.x - e11.x || 0, a2 = this.z - e11.z || 0;
      return this.x = i2 * r4 + a2 * n2 + e11.x, this.z = a2 * r4 - i2 * n2 + e11.z, this;
    }
    rotateYNew(e11, t2) {
      return this.clone().rotateY(e11, t2);
    }
    rotateZ(e11, t2) {
      let n2 = Math.sin(t2), r4 = Math.cos(t2), i2 = this.x - e11.x || 0, a2 = this.y - e11.y || 0;
      return this.x = i2 * r4 - a2 * n2 + e11.x, this.y = i2 * n2 + a2 * r4 + e11.y, this;
    }
    rotateZNew(e11, t2) {
      return this.clone().rotateZ(e11, t2);
    }
    transformByMat4(e11) {
      let t2 = c(e11), n2 = this.x, r4 = this.y, i2 = this.z, a2 = t2[3] * n2 + t2[7] * r4 + t2[11] * i2 + t2[15] || 1;
      return this.x = (t2[0] * n2 + t2[4] * r4 + t2[8] * i2 + t2[12]) / a2, this.y = (t2[1] * n2 + t2[5] * r4 + t2[9] * i2 + t2[13]) / a2, this.z = (t2[2] * n2 + t2[6] * r4 + t2[10] * i2 + t2[14]) / a2, this;
    }
    transformByMat4New(e11) {
      return this.clone().transformByMat4(e11);
    }
    transformByMat3(e11) {
      let t2 = s(e11), n2 = this.x, r4 = this.y, i2 = this.z;
      return this.x = t2[0] * n2 + t2[3] * r4 + t2[6] * i2, this.y = t2[1] * n2 + t2[4] * r4 + t2[7] * i2, this.z = t2[2] * n2 + t2[5] * r4 + t2[8] * i2, this;
    }
    transformByMat3New(e11) {
      return this.clone().transformByMat3(e11);
    }
    transformByQuat(e11) {
      let t2, n2, r4, i2;
      Array.isArray(e11) ? [t2, n2, r4, i2] = e11 : { x: t2, y: n2, z: r4, w: i2 } = e11;
      let a2 = this.x, o3 = this.y, s3 = this.z, c4 = n2 * s3 - r4 * o3 || 0, l4 = r4 * a2 - t2 * s3 || 0, u4 = t2 * o3 - n2 * a2 || 0, d4 = n2 * u4 - r4 * l4 || 0, f3 = r4 * c4 - t2 * u4 || 0, p3 = t2 * l4 - n2 * c4 || 0, m3 = 2 * i2 || 0;
      return this.x = a2 + c4 * m3 + d4 * 2, this.y = o3 + l4 * m3 + f3 * 2, this.z = s3 + u4 * m3 + p3 * 2, this;
    }
    transformByQuatNew(e11) {
      return this.clone().transformByQuat(e11);
    }
    negate() {
      return this.multiplyScalar(-1);
    }
    negateNew() {
      return this.multiplyScalarNew(-1);
    }
    inverse() {
      return this.x = this.x === 0 ? 0 : 1 / this.x, this.y = this.y === 0 ? 0 : 1 / this.y, this.z = this.z === 0 ? 0 : 1 / this.z, this;
    }
    inverseNew() {
      return this.clone().inverse();
    }
    normalise() {
      return this.divideScalar(this.length);
    }
    normaliseNew() {
      return this.divideScalarNew(this.length);
    }
    distance(e11) {
      let t2 = this.x - e11.x || 0, n2 = this.y - e11.y || 0, r4 = this.z - e11.z || 0;
      return Math.sqrt(t2 * t2 + n2 * n2 + r4 * r4);
    }
    distanceX(e11) {
      return this.x - e11.x;
    }
    distanceY(e11) {
      return this.y - e11.y;
    }
    distanceZ(e11) {
      return this.z - e11.z;
    }
    dot(e11) {
      return this.x * e11.x + this.y * e11.y + this.z * e11.z;
    }
    cross(e11) {
      let t2 = this.x, n2 = this.y, r4 = this.z;
      return this.reset(n2 * e11.z - r4 * e11.y, r4 * e11.x - t2 * e11.z, t2 * e11.y - n2 * e11.x);
    }
    crossNew(e11) {
      return this.clone().cross(e11);
    }
    ceil() {
      return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this;
    }
    ceilNew() {
      return this.clone().ceil();
    }
    floor() {
      return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this;
    }
    floorNew() {
      return this.clone().floor();
    }
    round() {
      return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this;
    }
    roundNew() {
      return this.clone().round();
    }
    fract() {
      return this.x -= Math.floor(this.x), this.y -= Math.floor(this.y), this.z -= Math.floor(this.z), this;
    }
    fractNew() {
      return this.clone().fract();
    }
    lerp(e11, t2) {
      return this.x += t2 * (e11.x - this.x), this.y += t2 * (e11.y - this.y), this.z += t2 * (e11.z - this.z), this;
    }
    lerpNew(e11, t2) {
      return this.clone().lerp(e11, t2);
    }
    toArray(e11, t2 = 0) {
      return e11[t2] = this.x, e11[t2 + 1] = this.y, e11[t2 + 2] = this.z, e11;
    }
    #e = 0;
    set x(e11) {
      if (typeof e11 == "number") this.#e = e11 || 0;
      else throw TypeError("X should be a number");
    }
    get x() {
      return this.#e || 0;
    }
    #t = 0;
    set y(e11) {
      if (typeof e11 == "number") this.#t = e11 || 0;
      else throw TypeError("Y should be a number");
    }
    get y() {
      return this.#t || 0;
    }
    #n = 0;
    set z(e11) {
      if (typeof e11 == "number") this.#n = e11 || 0;
      else throw TypeError("Z should be a number");
    }
    get z() {
      return this.#n || 0;
    }
    set lengthSquared(e11) {
      if (typeof e11 == "number") {
        let t2 = this.lengthSquared;
        t2 > 0 && this.multiplyScalar(Math.sqrt(e11 / t2));
      } else throw TypeError("length should be a number");
    }
    get lengthSquared() {
      return this.x * this.x + this.y * this.y + this.z * this.z;
    }
    set length(e11) {
      if (typeof e11 == "number") {
        let t2 = this.length;
        t2 > 0 && this.multiplyScalar(e11 / t2);
      } else throw TypeError("length should be a number");
    }
    get length() {
      return Math.sqrt(this.lengthSquared);
    }
    set radius(e11) {
      this.x = e11;
    }
    get radius() {
      return this.x;
    }
    set phi(e11) {
      this.y = e11;
    }
    get phi() {
      return this.y;
    }
    set theta(e11) {
      this.z = e11;
    }
    get theta() {
      return this.z;
    }
    set width(e11) {
      this.x = e11;
    }
    get width() {
      return this.x;
    }
    set height(e11) {
      this.y = e11;
    }
    get height() {
      return this.y;
    }
    set depth(e11) {
      this.z = e11;
    }
    get depth() {
      return this.z;
    }
    get area() {
      return this.x * this.y * this.z;
    }
    get array() {
      return [
        this.x,
        this.y,
        this.z
      ];
    }
    get xyz() {
      return new e3(this.x, this.y, this.z);
    }
    set xyz(e11) {
      Array.isArray(e11) ? this.reset(e11[0], e11[1], e11[2]) : (this.x = e11.x, this.y = e11.y, this.z = e11.z);
    }
    get yzx() {
      return new e3(this.y, this.z, this.x);
    }
    set yzx(t2) {
      let n2 = e3.interpolate(t2);
      this.reset(n2.z, n2.x, n2.y);
    }
    get zxy() {
      return new e3(this.z, this.x, this.y);
    }
    set zxy(t2) {
      let n2 = e3.interpolate(t2);
      this.reset(n2.y, n2.z, n2.x);
    }
    get xy() {
      return new l(this.x, this.y);
    }
    set xy(e11) {
      e11 = l.interpolate(e11), this.x = e11.x, this.y = e11.y;
    }
    get yz() {
      return new l(this.y, this.z);
    }
    set yz(e11) {
      e11 = l.interpolate(e11), this.y = e11.x, this.z = e11.y;
    }
    get zx() {
      return new l(this.z, this.x);
    }
    set zx(e11) {
      e11 = l.interpolate(e11), this.z = e11.x, this.x = e11.y;
    }
    get yx() {
      return new l(this.y, this.x);
    }
    set yx(e11) {
      e11 = l.interpolate(e11), this.x = e11.y, this.y = e11.x;
    }
    get zy() {
      return new l(this.z, this.y);
    }
    set zy(e11) {
      e11 = l.interpolate(e11), this.z = e11.x, this.y = e11.y;
    }
    get xx() {
      return new l(this.x, this.x);
    }
    set xx(e11) {
      this.x = l.interpolate(e11).x;
    }
    get yy() {
      return new l(this.y, this.y);
    }
    set yy(e11) {
      this.y = l.interpolate(e11).x;
    }
    get zz() {
      return new l(this.z, this.z);
    }
    set zz(e11) {
      this.z = l.interpolate(e11).x;
    }
    static interpolate(t2) {
      if (typeof t2 == "number") {
        if (isNaN(t2)) throw Error("The passed interpolant could not be parsed into a Vec3");
        return new e3(t2, t2, t2);
      } else if (typeof t2 == "string") {
        let n2 = t2.split(","), r4 = Number(n2[0]), i2 = Number(n2[1]), a2 = Number(n2[2]);
        if (n2.length >= 3 && !isNaN(r4) && !isNaN(i2) && !isNaN(a2)) return new e3(r4, i2, a2);
        throw Error("The passed interpolant could not be parsed into a Vec3");
      } else if (Array.isArray(t2)) return new e3(t2[0], t2[1], t2[2]);
      else return new e3(t2.x, t2.y, t2.z);
    }
    static lerp(t2, n2, r4) {
      return new e3(t2.x + r4 * (n2.x - t2.x), t2.y + r4 * (n2.y - t2.y), t2.z + r4 * (n2.z - t2.z));
    }
    static getAngle(e11, t2) {
      let n2 = e11.lengthSquared;
      n2 > 0 && (n2 = 1 / Math.sqrt(n2));
      let r4 = t2.lengthSquared;
      r4 > 0 && (r4 = 1 / Math.sqrt(r4));
      let i2 = (e11.x * t2.x + e11.y * t2.y + e11.z * t2.z) * n2 * r4;
      return i2 > 1 ? 0 : i2 < -1 ? Math.PI : Math.acos(i2);
    }
    static fromRotationMatrix(t2, n2 = "YXZ") {
      let r4 = Array.isArray(t2) ? t2 : t2.array, i2 = new e3();
      return n2 === "XYZ" ? (i2.y = Math.asin(Math.min(Math.max(r4[8], -1), 1)), Math.abs(r4[8]) < 0.99999 ? (i2.x = Math.atan2(-r4[9], r4[10]), i2.z = Math.atan2(-r4[4], r4[0])) : (i2.x = Math.atan2(r4[6], r4[5]), i2.z = 0)) : n2 === "YXZ" ? (i2.x = Math.asin(-Math.min(Math.max(r4[9], -1), 1)), Math.abs(r4[9]) < 0.99999 ? (i2.y = Math.atan2(r4[8], r4[10]), i2.z = Math.atan2(r4[1], r4[5])) : (i2.y = Math.atan2(-r4[2], r4[0]), i2.z = 0)) : n2 === "ZXY" ? (i2.x = Math.asin(Math.min(Math.max(r4[6], -1), 1)), Math.abs(r4[6]) < 0.99999 ? (i2.y = Math.atan2(-r4[2], r4[10]), i2.z = Math.atan2(-r4[4], r4[5])) : (i2.y = 0, i2.z = Math.atan2(r4[1], r4[0]))) : n2 === "ZYX" ? (i2.y = Math.asin(-Math.min(Math.max(r4[2], -1), 1)), Math.abs(r4[2]) < 0.99999 ? (i2.x = Math.atan2(r4[6], r4[10]), i2.z = Math.atan2(r4[1], r4[0])) : (i2.x = 0, i2.z = Math.atan2(-r4[4], r4[5]))) : n2 === "YZX" ? (i2.z = Math.asin(Math.min(Math.max(r4[1], -1), 1)), Math.abs(r4[1]) < 0.99999 ? (i2.x = Math.atan2(-r4[9], r4[5]), i2.y = Math.atan2(-r4[2], r4[0])) : (i2.x = 0, i2.y = Math.atan2(r4[8], r4[10]))) : n2 === "XZY" && (i2.z = Math.asin(-Math.min(Math.max(r4[4], -1), 1)), Math.abs(r4[4]) < 0.99999 ? (i2.x = Math.atan2(r4[6], r4[5]), i2.y = Math.atan2(r4[8], r4[0])) : (i2.x = Math.atan2(-r4[9], r4[10]), i2.y = 0)), i2;
    }
    [Symbol.iterator]() {
      return this.array[Symbol.iterator]();
    }
  };

  // node_modules/wtc-math/dist/index.es.js
  var r2 = class r3 {
    constructor(...e11) {
      this._x = 0, this._y = 0, this._z = 0, this._w = 0, this.reset(...e11);
    }
    reset(...e11) {
      let [t2, n2, r4, i2] = e11;
      return isNaN(t2) && (t2 = 0), isNaN(n2) && (n2 = 0), isNaN(r4) && (r4 = 0), isNaN(i2) && (i2 = 0), this.x = t2, this.y = n2, this.z = r4, this.w = i2, this;
    }
    resetToVector(e11) {
      return Array.isArray(e11) ? this.reset(e11[0], e11[1], e11[2], e11[3]) : (typeof e11 == "object" && e11 && (this.x = e11.x, this.y = e11.y, this.z = e11.z, this.w = e11.w), this);
    }
    clone() {
      return new r3(this.x, this.y, this.z, this.w);
    }
    add(e11) {
      return this.x += e11.x, this.y += e11.y, this.z += e11.z, this.w += e11.w, this;
    }
    addNew(e11) {
      return this.clone().add(e11);
    }
    addScalar(e11) {
      return e11 ||= 0, this.x += e11, this.y += e11, this.z += e11, this.w += e11, this;
    }
    addScalarNew(e11) {
      return this.clone().addScalar(e11);
    }
    subtract(e11) {
      return this.x -= e11.x, this.y -= e11.y, this.z -= e11.z, this.w -= e11.w, this;
    }
    subtractNew(e11) {
      return this.clone().subtract(e11);
    }
    subtractScalar(e11) {
      return e11 ||= 0, this.x -= e11, this.y -= e11, this.z -= e11, this.w -= e11, this;
    }
    subtractScalarNew(e11) {
      return this.clone().subtractScalar(e11);
    }
    divide(e11) {
      return e11.x === 0 ? this.x = 0 : this.x /= e11.x, e11.y === 0 ? this.y = 0 : this.y /= e11.y, e11.z === 0 ? this.z = 0 : this.z /= e11.z, e11.w === 0 ? this.w = 0 : this.w /= e11.w, this;
    }
    divideNew(e11) {
      return this.clone().divide(e11);
    }
    divideScalar(e11) {
      return e11 ||= 0, e11 === 0 ? (this.x = 0, this.y = 0, this.z = 0, this.w = 0) : (this.x /= e11, this.y /= e11, this.z /= e11, this.w /= e11), this;
    }
    divideScalarNew(e11) {
      return this.clone().divideScalar(e11);
    }
    multiply(e11) {
      return this.x *= e11.x, this.y *= e11.y, this.z *= e11.z, this.w *= e11.w, this;
    }
    multiplyNew(e11) {
      return this.clone().multiply(e11);
    }
    multiplyScalar(e11) {
      return e11 ||= 0, this.x *= e11, this.y *= e11, this.z *= e11, this.w *= e11, this;
    }
    multiplyScalarNew(e11) {
      return this.clone().multiplyScalar(e11);
    }
    scale(e11) {
      return this.multiplyScalar(e11);
    }
    scaleNew(e11) {
      return this.multiplyScalarNew(e11);
    }
    rotateX(e11, t2) {
      let n2 = Math.sin(t2), r4 = Math.cos(t2), i2 = this.y - e11.y || 0, a2 = this.z - e11.z || 0;
      return this.y = i2 * r4 - a2 * n2 + e11.y, this.z = i2 * n2 + a2 * r4 + e11.z, this;
    }
    rotateXNew(e11, t2) {
      return this.clone().rotateX(e11, t2);
    }
    rotateY(e11, t2) {
      let n2 = Math.sin(t2), r4 = Math.cos(t2), i2 = this.x - e11.x || 0, a2 = this.z - e11.z || 0;
      return this.x = i2 * r4 + a2 * n2 + e11.x, this.z = a2 * r4 - i2 * n2 + e11.z, this;
    }
    rotateYNew(e11, t2) {
      return this.clone().rotateY(e11, t2);
    }
    rotateZ(e11, t2) {
      let n2 = Math.sin(t2), r4 = Math.cos(t2), i2 = this.x - e11.x || 0, a2 = this.y - e11.y || 0;
      return this.x = i2 * r4 - a2 * n2 + e11.x, this.y = i2 * n2 + a2 * r4 + e11.y, this;
    }
    rotateZNew(e11, t2) {
      return this.clone().rotateZ(e11, t2);
    }
    transformByMat4(e11) {
      let n2 = c(e11), r4 = this.x, i2 = this.y, a2 = this.z, o3 = this.w;
      return this.x = n2[0] * r4 + n2[4] * i2 + n2[8] * a2 + n2[12] * o3, this.y = n2[1] * r4 + n2[5] * i2 + n2[9] * a2 + n2[13] * o3, this.z = n2[2] * r4 + n2[6] * i2 + n2[10] * a2 + n2[14] * o3, this.w = n2[3] * r4 + n2[7] * i2 + n2[11] * a2 + n2[15] * o3, this;
    }
    transformByMat4New(e11) {
      return this.clone().transformByMat4(e11);
    }
    transformByQuat(e11) {
      let t2, n2, r4, i2;
      Array.isArray(e11) ? [t2, n2, r4, i2] = e11 : { x: t2, y: n2, z: r4, w: i2 } = e11;
      let a2 = this.x, o3 = this.y, s3 = this.z, c4 = i2 * a2 + n2 * s3 - r4 * o3 || 0, l4 = i2 * o3 + r4 * a2 - t2 * s3 || 0, u4 = i2 * s3 + t2 * o3 - n2 * a2 || 0, d4 = -t2 * a2 - n2 * o3 - r4 * s3 || 0;
      return this.x = c4 * i2 + d4 * -t2 + l4 * -r4 - u4 * -n2, this.y = l4 * i2 + d4 * -n2 + u4 * -t2 - c4 * -r4, this.z = u4 * i2 + d4 * -r4 + c4 * -n2 - l4 * -t2, this;
    }
    transformByQuatNew(e11) {
      return this.clone().transformByQuat(e11);
    }
    negate() {
      return this.multiplyScalar(-1);
    }
    negateNew() {
      return this.multiplyScalarNew(-1);
    }
    inverse() {
      return this.x = this.x === 0 ? 0 : 1 / this.x, this.y = this.y === 0 ? 0 : 1 / this.y, this.z = this.z === 0 ? 0 : 1 / this.z, this.w = this.w === 0 ? 0 : 1 / this.w, this;
    }
    inverseNew() {
      return this.clone().inverse();
    }
    normalise() {
      let e11 = this.length;
      return e11 === 0 ? (this.x = 0, this.y = 0, this.z = 0, this.w = 1) : this.divideScalar(e11), this;
    }
    normaliseNew() {
      return this.clone().normalise();
    }
    distance(e11) {
      let t2 = this.x - e11.x || 0, n2 = this.y - e11.y || 0, r4 = this.z - e11.z || 0, i2 = this.w - e11.w || 0;
      return Math.sqrt(t2 * t2 + n2 * n2 + r4 * r4 + i2 * i2);
    }
    distanceX(e11) {
      return this.x - e11.x;
    }
    distanceY(e11) {
      return this.y - e11.y;
    }
    distanceZ(e11) {
      return this.z - e11.z;
    }
    distanceW(e11) {
      return this.w - e11.w;
    }
    dot(e11) {
      return this.x * e11.x + this.y * e11.y + this.z * e11.z + this.w * e11.w;
    }
    cross(e11, t2) {
      let n2 = e11.x * t2.y - e11.y * t2.x, r4 = e11.x * t2.z - e11.z * t2.x, i2 = e11.x * t2.w - e11.w * t2.x, a2 = e11.y * t2.z - e11.z * t2.y, o3 = e11.y * t2.w - e11.w * t2.y, s3 = e11.z * t2.w - e11.w * t2.z, c4 = this.x, l4 = this.y, u4 = this.z, d4 = this.w;
      return this.reset(l4 * s3 - u4 * o3 + d4 * a2, -(c4 * s3) + u4 * i2 - d4 * r4, c4 * o3 - l4 * i2 + d4 * n2, -(c4 * a2) + l4 * r4 - u4 * n2);
    }
    crossNew(e11, t2) {
      return this.clone().cross(e11, t2);
    }
    ceil() {
      return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this.w = Math.ceil(this.w), this;
    }
    ceilNew() {
      return this.clone().ceil();
    }
    floor() {
      return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this.w = Math.floor(this.w), this;
    }
    floorNew() {
      return this.clone().floor();
    }
    round() {
      return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this.w = Math.round(this.w), this;
    }
    roundNew() {
      return this.clone().round();
    }
    fract() {
      return this.x -= Math.floor(this.x), this.y -= Math.floor(this.y), this.z -= Math.floor(this.z), this.w -= Math.floor(this.w), this;
    }
    fractNew() {
      return this.clone().fract();
    }
    lerp(e11, t2) {
      return this.x += t2 * (e11.x - this.x), this.y += t2 * (e11.y - this.y), this.z += t2 * (e11.z - this.z), this.w += t2 * (e11.w - this.w), this;
    }
    lerpNew(e11, t2) {
      return this.clone().lerp(e11, t2);
    }
    toArray(e11, t2 = 0) {
      return e11[t2] = this.x, e11[t2 + 1] = this.y, e11[t2 + 2] = this.z, e11[t2 + 3] = this.w, e11;
    }
    set x(e11) {
      if (typeof e11 == "number") this._x = e11 || 0;
      else throw TypeError("X should be a number");
    }
    get x() {
      return this._x || 0;
    }
    set y(e11) {
      if (typeof e11 == "number") this._y = e11 || 0;
      else throw TypeError("Y should be a number");
    }
    get y() {
      return this._y || 0;
    }
    set z(e11) {
      if (typeof e11 == "number") this._z = e11 || 0;
      else throw TypeError("Z should be a number");
    }
    get z() {
      return this._z || 0;
    }
    set w(e11) {
      if (typeof e11 == "number") this._w = e11 || 0;
      else throw TypeError("W should be a number");
    }
    get w() {
      return this._w || 0;
    }
    set lengthSquared(e11) {
      if (typeof e11 == "number") {
        let t2 = this.lengthSquared;
        t2 > 0 && this.multiplyScalar(Math.sqrt(e11 / t2));
      } else throw TypeError("length should be a number");
    }
    get lengthSquared() {
      return this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w;
    }
    set length(e11) {
      if (typeof e11 == "number") {
        let t2 = this.length;
        t2 > 0 && this.multiplyScalar(e11 / t2);
      } else throw TypeError("length should be a number");
    }
    get length() {
      return Math.sqrt(this.lengthSquared);
    }
    set width(e11) {
      this.x = e11;
    }
    get width() {
      return this.x;
    }
    set height(e11) {
      this.y = e11;
    }
    get height() {
      return this.y;
    }
    set depth(e11) {
      this.z = e11;
    }
    get depth() {
      return this.z;
    }
    get area() {
      return this.x * this.y * this.z * this.w;
    }
    get array() {
      return [
        this.x,
        this.y,
        this.z,
        this.w
      ];
    }
    get xyzw() {
      return new r3(this.x, this.y, this.z, this.w);
    }
    set xyzw(e11) {
      Array.isArray(e11) ? (this.x = e11[0], this.y = e11[1], this.z = e11[2], this.w = e11[3]) : (this.x = e11.x, this.y = e11.y, this.z = e11.z, this.w = e11.w);
    }
    get yzwx() {
      return new r3(this.y, this.z, this.w, this.x);
    }
    set yzwx(e11) {
      Array.isArray(e11) ? (this.y = e11[0], this.z = e11[1], this.w = e11[2], this.x = e11[3]) : (this.y = e11.x, this.z = e11.y, this.w = e11.z, this.x = e11.w);
    }
    get zwxy() {
      return new r3(this.z, this.w, this.x, this.y);
    }
    set zwxy(e11) {
      Array.isArray(e11) ? (this.z = e11[0], this.w = e11[1], this.x = e11[2], this.y = e11[3]) : (this.z = e11.x, this.w = e11.y, this.x = e11.z, this.y = e11.w);
    }
    get wxyz() {
      return new r3(this.w, this.x, this.y, this.z);
    }
    set wxyz(e11) {
      Array.isArray(e11) ? (this.w = e11[0], this.x = e11[1], this.y = e11[2], this.z = e11[3]) : (this.w = e11.x, this.x = e11.y, this.y = e11.z, this.z = e11.w);
    }
    get xyz() {
      return new u(this.x, this.y, this.z);
    }
    set xyz(e11) {
      Array.isArray(e11) ? (this.x = e11[0], this.y = e11[1], this.z = e11[2]) : (this.x = e11.x, this.y = e11.y, this.z = e11.z);
    }
    get yzx() {
      return new u(this.y, this.z, this.x);
    }
    set yzx(e11) {
      let t2 = u.interpolate(e11);
      this.y = t2.x, this.z = t2.y, this.x = t2.z;
    }
    get zxy() {
      return new u(this.z, this.x, this.y);
    }
    set zxy(e11) {
      let t2 = u.interpolate(e11);
      this.z = t2.x, this.x = t2.y, this.y = t2.z;
    }
    get xx() {
      return new l(this.x, this.x);
    }
    set xx(t2) {
      this.x = l.interpolate(t2).x;
    }
    get xy() {
      return new l(this.x, this.y);
    }
    set xy(t2) {
      t2 = l.interpolate(t2), this.x = t2.x, this.y = t2.y;
    }
    get xz() {
      return new l(this.x, this.z);
    }
    set xz(t2) {
      t2 = l.interpolate(t2), this.x = t2.x, this.z = t2.y;
    }
    get xw() {
      return new l(this.x, this.w);
    }
    set xw(t2) {
      t2 = l.interpolate(t2), this.x = t2.x, this.w = t2.y;
    }
    get yx() {
      return new l(this.y, this.x);
    }
    set yx(t2) {
      t2 = l.interpolate(t2), this.x = t2.y, this.y = t2.x;
    }
    get yy() {
      return new l(this.y, this.y);
    }
    set yy(t2) {
      this.y = l.interpolate(t2).x;
    }
    get yz() {
      return new l(this.y, this.z);
    }
    set yz(t2) {
      t2 = l.interpolate(t2), this.y = t2.x, this.z = t2.y;
    }
    get yw() {
      return new l(this.y, this.w);
    }
    set yw(t2) {
      t2 = l.interpolate(t2), this.y = t2.x, this.w = t2.y;
    }
    get zx() {
      return new l(this.z, this.x);
    }
    set zx(t2) {
      t2 = l.interpolate(t2), this.z = t2.x, this.x = t2.y;
    }
    get zy() {
      return new l(this.z, this.y);
    }
    set zy(t2) {
      t2 = l.interpolate(t2), this.z = t2.x, this.y = t2.y;
    }
    get zz() {
      return new l(this.z, this.z);
    }
    set zz(t2) {
      this.z = l.interpolate(t2).x;
    }
    get zw() {
      return new l(this.z, this.w);
    }
    set zw(t2) {
      t2 = l.interpolate(t2), this.z = t2.x, this.w = t2.y;
    }
    get wx() {
      return new l(this.w, this.x);
    }
    set wx(t2) {
      t2 = l.interpolate(t2), this.w = t2.x, this.x = t2.y;
    }
    get wy() {
      return new l(this.w, this.y);
    }
    set wy(t2) {
      t2 = l.interpolate(t2), this.w = t2.x, this.y = t2.y;
    }
    get wz() {
      return new l(this.w, this.z);
    }
    set wz(t2) {
      t2 = l.interpolate(t2), this.w = t2.x, this.z = t2.y;
    }
    get ww() {
      return new l(this.w, this.w);
    }
    set ww(t2) {
      this.w = l.interpolate(t2).x;
    }
    static interpolate(e11) {
      if (typeof e11 == "number") {
        if (isNaN(e11)) throw Error("The passed interpolant could not be parsed into a Vec4");
        return new r3(e11, e11, e11, e11);
      } else if (typeof e11 == "string") {
        let t2 = e11.split(","), n2 = Number(t2[0]), i2 = Number(t2[1]), a2 = Number(t2[2]), o3 = Number(t2[3]);
        if (t2.length >= 4 && !isNaN(n2) && !isNaN(i2) && !isNaN(a2) && !isNaN(o3)) return new r3(n2, i2, a2, o3);
        throw Error("The passed interpolant could not be parsed into a Vec4");
      } else if (Array.isArray(e11)) return new r3(e11[0], e11[1], e11[2], e11[3]);
      else return new r3(e11.x, e11.y, e11.z, e11.w);
    }
    static lerp(e11, t2, n2) {
      return new r3(e11.x + n2 * (t2.x - e11.x), e11.y + n2 * (t2.y - e11.y), e11.z + n2 * (t2.z - e11.z), e11.w + n2 * (t2.w - e11.w));
    }
    static getAngle(e11, t2) {
      let n2 = e11.length * t2.length;
      if (n2 === 0) return Math.PI / 2;
      let r4 = e11.dot(t2) / n2;
      return Math.acos(Math.min(1, Math.max(-1, r4)));
    }
    [Symbol.iterator]() {
      return this.array[Symbol.iterator]();
    }
  };
  var c2 = [
    1,
    0,
    0,
    0,
    1,
    0,
    0,
    0,
    1
  ];
  var l2 = function(e11) {
    return [
      "a11",
      "a12",
      "a13",
      "a21",
      "a22",
      "a23",
      "a31",
      "a32",
      "a33"
    ].indexOf(e11);
  };
  var u2 = function(e11, t2) {
    return isNaN(e11) ? c2[l2(t2)] : Number(e11);
  };
  var d = class e4 {
    constructor(...e11) {
      this.reset(...e11);
    }
    reset(...e11) {
      let [t2, n2, r4, i2, a2, o3, s3, c4, l4] = e11;
      return this.a11 = u2(t2, "a11"), this.a12 = u2(n2, "a12"), this.a13 = u2(r4, "a13"), this.a21 = u2(i2, "a21"), this.a22 = u2(a2, "a22"), this.a23 = u2(o3, "a23"), this.a31 = u2(s3, "a31"), this.a32 = u2(c4, "a32"), this.a33 = u2(l4, "a33"), this;
    }
    resetToNormalMatrix(e11) {
      let t2 = e11.a11, n2 = e11.a12, r4 = e11.a13, i2 = e11.a14, a2 = e11.a21, o3 = e11.a22, s3 = e11.a23, c4 = e11.a24, l4 = e11.a31, u4 = e11.a32, d4 = e11.a33, f3 = e11.a34, p3 = e11.a41, m3 = e11.a42, h3 = e11.a43, g3 = e11.a44, _3 = t2 * o3 - n2 * a2, v3 = t2 * s3 - r4 * a2, y3 = t2 * c4 - i2 * a2, b3 = n2 * s3 - r4 * o3, x2 = n2 * c4 - i2 * o3, S2 = r4 * c4 - i2 * s3, C2 = l4 * m3 - u4 * p3, w2 = l4 * h3 - d4 * p3, T2 = l4 * g3 - f3 * p3, E2 = u4 * h3 - d4 * m3, D2 = u4 * g3 - f3 * m3, O2 = d4 * g3 - f3 * h3, k2 = _3 * O2 - v3 * D2 + y3 * E2 + b3 * T2 - x2 * w2 + S2 * C2;
      if (!k2) return this;
      let A2 = 1 / k2;
      return this.a11 = (o3 * O2 - s3 * D2 + c4 * E2) * A2, this.a12 = (s3 * T2 - a2 * O2 - c4 * w2) * A2, this.a13 = (a2 * D2 - o3 * T2 + c4 * C2) * A2, this.a21 = (r4 * D2 - n2 * O2 - i2 * E2) * A2, this.a22 = (t2 * O2 - r4 * T2 + i2 * w2) * A2, this.a23 = (n2 * T2 - t2 * D2 - i2 * C2) * A2, this.a31 = (m3 * S2 - h3 * x2 + g3 * b3) * A2, this.a32 = (h3 * y3 - p3 * S2 - g3 * v3) * A2, this.a33 = (p3 * x2 - m3 * y3 + g3 * _3) * A2, this;
    }
    resetToMat3(e11) {
      return this.a11 = e11.a11, this.a12 = e11.a12, this.a13 = e11.a13, this.a21 = e11.a21, this.a22 = e11.a22, this.a23 = e11.a23, this.a31 = e11.a31, this.a32 = e11.a32, this.a33 = e11.a33, this;
    }
    clone() {
      return new e4(this.a11, this.a12, this.a13, this.a21, this.a22, this.a23, this.a31, this.a32, this.a33);
    }
    transpose() {
      let e11 = this.a12, t2 = this.a13, n2 = this.a23;
      return this.a12 = this.a21, this.a13 = this.a31, this.a21 = e11, this.a23 = this.a32, this.a31 = t2, this.a32 = n2, this;
    }
    transposeNew() {
      return this.clone().transpose();
    }
    adjoint() {
      let e11 = this.a11, t2 = this.a12, n2 = this.a13, r4 = this.a21, i2 = this.a22, a2 = this.a23, o3 = this.a31, s3 = this.a32, c4 = this.a33;
      return this.a11 = i2 * c4 - a2 * s3, this.a12 = n2 * s3 - t2 * c4, this.a13 = t2 * a2 - n2 * i2, this.a21 = a2 * o3 - r4 * c4, this.a22 = e11 * c4 - n2 * o3, this.a23 = n2 * r4 - e11 * a2, this.a31 = r4 * s3 - i2 * o3, this.a32 = t2 * o3 - e11 * s3, this.a33 = e11 * i2 - t2 * r4, this;
    }
    adjointNew() {
      return this.clone().adjoint();
    }
    add(e11) {
      return this.a11 += e11.a11, this.a12 += e11.a12, this.a13 += e11.a13, this.a21 += e11.a21, this.a22 += e11.a22, this.a23 += e11.a23, this.a31 += e11.a31, this.a32 += e11.a32, this.a33 += e11.a33, this;
    }
    addNew(e11) {
      return this.clone().add(e11);
    }
    subtract(e11) {
      return this.a11 -= e11.a11, this.a12 -= e11.a12, this.a13 -= e11.a13, this.a21 -= e11.a21, this.a22 -= e11.a22, this.a23 -= e11.a23, this.a31 -= e11.a31, this.a32 -= e11.a32, this.a33 -= e11.a33, this;
    }
    subtractNew(e11) {
      return this.clone().subtract(e11);
    }
    multiply(e11) {
      let t2 = this.a11, n2 = this.a12, r4 = this.a13, i2 = this.a21, a2 = this.a22, o3 = this.a23, s3 = this.a31, c4 = this.a32, l4 = this.a33, u4 = e11.a11, d4 = e11.a12, f3 = e11.a13, p3 = e11.a21, m3 = e11.a22, h3 = e11.a23, g3 = e11.a31, _3 = e11.a32, v3 = e11.a33;
      return this.a11 = u4 * t2 + d4 * i2 + f3 * s3, this.a12 = u4 * n2 + d4 * a2 + f3 * c4, this.a13 = u4 * r4 + d4 * o3 + f3 * l4, this.a21 = p3 * t2 + m3 * i2 + h3 * s3, this.a22 = p3 * n2 + m3 * a2 + h3 * c4, this.a23 = p3 * r4 + m3 * o3 + h3 * l4, this.a31 = g3 * t2 + _3 * i2 + v3 * s3, this.a32 = g3 * n2 + _3 * a2 + v3 * c4, this.a33 = g3 * r4 + _3 * o3 + v3 * l4, this;
    }
    multiplyNew(e11) {
      return this.clone().multiply(e11);
    }
    multiplyScalar(e11) {
      return this.a11 *= e11, this.a12 *= e11, this.a13 *= e11, this.a21 *= e11, this.a22 *= e11, this.a23 *= e11, this.a31 *= e11, this.a32 *= e11, this.a33 *= e11, this;
    }
    multiplyScalarNew(e11) {
      return this.clone().multiplyScalar(e11);
    }
    scale(e11) {
      return this.multiplyScalar(e11);
    }
    scaleNew(e11) {
      return this.multiplyScalarNew(e11);
    }
    scaleByVec2(e11) {
      let t2 = Array.isArray(e11) ? e11 : [e11.x, e11.y];
      return this.a11 *= t2[0], this.a12 *= t2[0], this.a13 *= t2[0], this.a21 *= t2[1], this.a22 *= t2[1], this.a23 *= t2[1], this;
    }
    scaleByVec2New(e11) {
      return this.clone().scaleByVec2(e11);
    }
    translate(e11) {
      let [t2, n2] = Array.isArray(e11) ? e11 : [e11.x, e11.y];
      return this.a31 += t2 * this.a11 + n2 * this.a21, this.a32 += t2 * this.a12 + n2 * this.a22, this.a33 += t2 * this.a13 + n2 * this.a23, this;
    }
    translateNew(e11) {
      return this.clone().translate(e11);
    }
    rotate(e11) {
      let t2 = this.a11, n2 = this.a12, r4 = this.a13, i2 = this.a21, a2 = this.a22, o3 = this.a23, s3 = Math.sin(e11), c4 = Math.cos(e11);
      return this.a11 = t2 * c4 + i2 * s3, this.a12 = n2 * c4 + a2 * s3, this.a13 = r4 * c4 + o3 * s3, this.a21 = i2 * c4 - t2 * s3, this.a22 = a2 * c4 - n2 * s3, this.a23 = o3 * c4 - r4 * s3, this;
    }
    rotateNew(e11) {
      return this.clone().rotate(e11);
    }
    invert() {
      let e11 = this.a11, t2 = this.a12, n2 = this.a13, r4 = this.a21, i2 = this.a22, a2 = this.a23, o3 = this.a31, s3 = this.a32, c4 = this.a33, l4 = c4 * i2 - a2 * s3, u4 = -c4 * r4 + a2 * o3, d4 = s3 * r4 - i2 * o3, f3 = e11 * l4 + t2 * u4 + n2 * d4;
      if (f3) {
        let p3 = 1 / f3;
        this.a11 = l4 * p3, this.a12 = (-c4 * t2 + n2 * s3) * p3, this.a13 = (a2 * t2 - n2 * i2) * p3, this.a21 = u4 * p3, this.a22 = (c4 * e11 - n2 * o3) * p3, this.a23 = (-a2 * e11 + n2 * r4) * p3, this.a31 = d4 * p3, this.a32 = (-s3 * e11 + t2 * o3) * p3, this.a33 = (i2 * e11 - t2 * r4) * p3;
      }
      return this;
    }
    invertNew() {
      return this.clone().invert();
    }
    toString() {
      return `
      ${this.a11}, ${this.a12}, ${this.a13},
      ${this.a21}, ${this.a22}, ${this.a23},
      ${this.a31}, ${this.a32}, ${this.a33}
    `;
    }
    toArray(e11, t2 = 0) {
      return e11[t2] = this.a11, e11[t2 + 1] = this.a12, e11[t2 + 2] = this.a13, e11[t2 + 3] = this.a21, e11[t2 + 4] = this.a22, e11[t2 + 5] = this.a23, e11[t2 + 6] = this.a31, e11[t2 + 7] = this.a32, e11[t2 + 8] = this.a33, e11;
    }
    #e = 0;
    set a11(e11) {
      if (typeof e11 == "number") this.#e = e11;
      else throw TypeError("a11 should be a number");
    }
    get a11() {
      return this.#e || 0;
    }
    #t = 0;
    set a12(e11) {
      if (typeof e11 == "number") this.#t = e11;
      else throw TypeError("a12 should be a number");
    }
    get a12() {
      return this.#t || 0;
    }
    #n = 0;
    set a13(e11) {
      if (typeof e11 == "number") this.#n = e11;
      else throw TypeError("a13 should be a number");
    }
    get a13() {
      return this.#n || 0;
    }
    #r = 0;
    set a21(e11) {
      if (typeof e11 == "number") this.#r = e11;
      else throw TypeError("a21 should be a number");
    }
    get a21() {
      return this.#r || 0;
    }
    #i = 0;
    set a22(e11) {
      if (typeof e11 == "number") this.#i = e11;
      else throw TypeError("a22 should be a number");
    }
    get a22() {
      return this.#i || 0;
    }
    #a = 0;
    set a23(e11) {
      if (typeof e11 == "number") this.#a = e11;
      else throw TypeError("a23 should be a number");
    }
    get a23() {
      return this.#a || 0;
    }
    #o = 0;
    set a31(e11) {
      if (typeof e11 == "number") this.#o = e11;
      else throw TypeError("a31 should be a number");
    }
    get a31() {
      return this.#o || 0;
    }
    #s = 0;
    set a32(e11) {
      if (typeof e11 == "number") this.#s = e11;
      else throw TypeError("a32 should be a number");
    }
    get a32() {
      return this.#s || 0;
    }
    #c = 0;
    set a33(e11) {
      if (typeof e11 == "number") this.#c = e11;
      else throw TypeError("a33 should be a number");
    }
    get a33() {
      return this.#c || 0;
    }
    get frobeniusnorm() {
      return Math.hypot(...this.array);
    }
    get array() {
      return [
        this.a11,
        this.a12,
        this.a13,
        this.a21,
        this.a22,
        this.a23,
        this.a31,
        this.a32,
        this.a33
      ];
    }
    get columnArray() {
      return this.array;
    }
    get rowArray() {
      return [
        this.a11,
        this.a21,
        this.a31,
        this.a12,
        this.a22,
        this.a32,
        this.a13,
        this.a23,
        this.a33
      ];
    }
    get determinantFunction() {
      let e11 = this.a33 * this.a22 - this.a23 * this.a32, t2 = -this.a33 * this.a21 + this.a23 * this.a31, n2 = this.a32 * this.a21 - this.a22 * this.a31;
      return {
        f: {
          b01: e11,
          b11: t2,
          b21: n2
        },
        determinant: this.a11 * e11 + this.a12 * t2 + this.a13 * n2
      };
    }
    get determinant() {
      let e11 = this.a33 * this.a22 - this.a23 * this.a32, t2 = -this.a33 * this.a21 + this.a23 * this.a31, n2 = this.a32 * this.a21 - this.a22 * this.a31;
      return this.a11 * e11 + this.a12 * t2 + this.a13 * n2;
    }
    static fromAngle(t2) {
      let n2 = Math.sin(t2), r4 = Math.cos(t2);
      return new e4(r4, n2, 0, -n2, r4, 0, 0, 0, 1);
    }
    static fromScalingVec2(t2) {
      let n2 = Array.isArray(t2) ? t2 : [t2.x, t2.y];
      return new e4(n2[0], 0, 0, 0, n2[1], 0, 0, 0, 1);
    }
    static fromQuat(t2) {
      let n2 = Array.isArray(t2) ? t2 : [
        t2.x,
        t2.y,
        t2.z,
        t2.w
      ], [r4, i2, a2, o3] = n2, [s3, c4, l4] = n2.map((e11) => e11 * 2), u4 = r4 * s3, d4 = i2 * s3, f3 = i2 * c4, p3 = a2 * s3, m3 = a2 * c4, h3 = a2 * l4, g3 = o3 * s3, _3 = o3 * c4, v3 = o3 * l4;
      return new e4(1 - f3 - h3, d4 + v3, p3 - _3, d4 - v3, 1 - u4 - h3, m3 + g3, p3 + _3, m3 - g3, 1 - u4 - f3);
    }
    static fromMat4(t2) {
      return t2.determinant ? new e4().resetToNormalMatrix(t2) : null;
    }
    static fromProjection(t2, n2) {
      return new e4(2 / t2, 0, 0, 0, -2 / n2, 0, -1, 1, 1);
    }
    static identity() {
      return new e4(...c2);
    }
    [Symbol.iterator]() {
      return this.array[Symbol.iterator]();
    }
  };
  var f = [
    0,
    0,
    0,
    1
  ];
  var p = function(e11) {
    return [
      "x",
      "y",
      "z",
      "w"
    ].indexOf(e11);
  };
  var m = function(e11, t2) {
    return isNaN(e11) ? f[p(t2)] : Number(e11);
  };
  var h = class e5 extends r2 {
    constructor(...e11) {
      super(...e11), this.reset(...e11);
    }
    reset(...e11) {
      let [t2, n2, r4, i2] = e11;
      return this.x = m(t2, "x"), this.y = m(n2, "y"), this.z = m(r4, "z"), this.w = m(i2, "w"), this;
    }
    resetToQuat(e11) {
      return this.x = e11.x, this.y = e11.y, this.z = e11.z, this.w = e11.w, this;
    }
    resetToAxisAngle(e11, t2) {
      let n2, r4, i2;
      Array.isArray(e11) ? [n2, r4, i2] = e11 : { x: n2, y: r4, z: i2 } = e11, t2 *= 0.5;
      let a2 = Math.sin(t2);
      return this.x = a2 * n2, this.y = a2 * r4, this.z = a2 * i2, this.w = Math.cos(t2), this;
    }
    resetToEuler(e11, t2 = "YXZ") {
      let n2, r4, i2;
      Array.isArray(e11) ? [n2, r4, i2] = e11 : { x: n2, y: r4, z: i2 } = e11;
      let a2 = Math.sin(n2 * 0.5), o3 = Math.cos(n2 * 0.5), s3 = Math.sin(r4 * 0.5), c4 = Math.cos(r4 * 0.5), l4 = Math.sin(i2 * 0.5), u4 = Math.cos(i2 * 0.5);
      return t2 === "XYZ" ? (this.x = a2 * c4 * u4 + o3 * s3 * l4, this.y = o3 * s3 * u4 - a2 * c4 * l4, this.z = o3 * c4 * l4 + a2 * s3 * u4, this.w = o3 * c4 * u4 - a2 * s3 * l4) : t2 === "YXZ" ? (this.x = a2 * c4 * u4 + o3 * s3 * l4, this.y = o3 * s3 * u4 - a2 * c4 * l4, this.z = o3 * c4 * l4 - a2 * s3 * u4, this.w = o3 * c4 * u4 + a2 * s3 * l4) : t2 === "ZXY" ? (this.x = a2 * c4 * u4 - o3 * s3 * l4, this.y = o3 * s3 * u4 + a2 * c4 * l4, this.z = o3 * c4 * l4 + a2 * s3 * u4, this.w = o3 * c4 * u4 - a2 * s3 * l4) : t2 === "ZYX" ? (this.x = a2 * c4 * u4 - o3 * s3 * l4, this.y = o3 * s3 * u4 + a2 * c4 * l4, this.z = o3 * c4 * l4 - a2 * s3 * u4, this.w = o3 * c4 * u4 + a2 * s3 * l4) : t2 === "YZX" ? (this.x = a2 * c4 * u4 + o3 * s3 * l4, this.y = o3 * s3 * u4 + a2 * c4 * l4, this.z = o3 * c4 * l4 - a2 * s3 * u4, this.w = o3 * c4 * u4 - a2 * s3 * l4) : t2 === "XZY" ? (this.x = a2 * c4 * u4 - o3 * s3 * l4, this.y = o3 * s3 * u4 - a2 * c4 * l4, this.z = o3 * c4 * l4 + a2 * s3 * u4, this.w = o3 * c4 * u4 + a2 * s3 * l4) : this.reset(), this;
    }
    slerp(e11, t2) {
      let n2 = this.x, r4 = this.y, i2 = this.z, a2 = this.w, o3 = e11.x, s3 = e11.y, c4 = e11.z, l4 = e11.w, u4 = n2 * o3 + r4 * s3 + i2 * c4 + a2 * l4;
      u4 < 0 && (u4 = -u4, o3 = -o3, s3 = -s3, c4 = -c4, l4 = -l4);
      let d4, f3;
      if (1 - u4 > 1e-6) {
        let e12 = Math.acos(u4), n3 = Math.sin(e12);
        d4 = Math.sin((1 - t2) * e12) / n3, f3 = Math.sin(t2 * e12) / n3;
      } else d4 = 1 - t2, f3 = t2;
      return this.x = d4 * n2 + f3 * o3, this.y = d4 * r4 + f3 * s3, this.z = d4 * i2 + f3 * c4, this.w = d4 * a2 + f3 * l4, this;
    }
    slerpNew(t2, n2) {
      return new e5(this.x, this.y, this.z, this.w).slerp(t2, n2);
    }
    clone() {
      return new e5(this.x, this.y, this.z, this.w);
    }
    toString() {
      return `${this.x}, ${this.y}, ${this.z}, ${this.w}`;
    }
    multiply(e11) {
      let t2 = this.x, n2 = this.y, r4 = this.z, i2 = this.w, a2 = e11.x, o3 = e11.y, s3 = e11.z, c4 = e11.w;
      return this.x = t2 * c4 + i2 * a2 + n2 * s3 - r4 * o3, this.y = n2 * c4 + i2 * o3 + r4 * a2 - t2 * s3, this.z = r4 * c4 + i2 * s3 + t2 * o3 - n2 * a2, this.w = i2 * c4 - t2 * a2 - n2 * o3 - r4 * s3, this;
    }
    multiplyNew(e11) {
      return this.clone().multiply(e11);
    }
    rotateX(e11, t2) {
      t2 *= 0.5;
      let n2 = this.x, r4 = this.y, i2 = this.z, a2 = this.w, o3 = Math.sin(t2), s3 = Math.cos(t2);
      return this.x = n2 * s3 + a2 * o3, this.y = r4 * s3 + i2 * o3, this.z = i2 * s3 - r4 * o3, this.w = a2 * s3 - n2 * o3, this;
    }
    rotateY(e11, t2) {
      t2 *= 0.5;
      let n2 = this.x, r4 = this.y, i2 = this.z, a2 = this.w, o3 = Math.sin(t2), s3 = Math.cos(t2);
      return this.x = n2 * s3 - i2 * o3, this.y = r4 * s3 + a2 * o3, this.z = i2 * s3 + n2 * o3, this.w = a2 * s3 - r4 * o3, this;
    }
    rotateZ(e11, t2) {
      t2 *= 0.5;
      let n2 = this.x, r4 = this.y, i2 = this.z, a2 = this.w, o3 = Math.sin(t2), s3 = Math.cos(t2);
      return this.x = n2 * s3 + r4 * o3, this.y = r4 * s3 - n2 * o3, this.z = i2 * s3 + a2 * o3, this.w = a2 * s3 - i2 * o3, this;
    }
    dot(e11) {
      return this.x * e11.x + this.y * e11.y + this.z * e11.z + this.w * e11.w;
    }
    conjugate() {
      return this.x = -this.x, this.y = -this.y, this.z = -this.z, this;
    }
    conjugateNew() {
      return this.clone().conjugate();
    }
    invert() {
      let e11 = this.dot(this);
      if (e11 === 0) return this;
      let t2 = 1 / e11;
      return this.x = -this.x * t2, this.y = -this.y * t2, this.z = -this.z * t2, this.w *= t2, this;
    }
    invertNew() {
      return this.clone().invert();
    }
    inverse() {
      return this.invert();
    }
    inverseNew() {
      return this.invertNew();
    }
    get normalW() {
      return Math.sqrt(Math.abs(1 - this.x * this.x - this.y * this.y - this.z * this.z));
    }
    static identity() {
      return new e5(0, 0, 0, 1);
    }
    static slerp(t2, n2, r4) {
      return new e5(t2.x, t2.y, t2.z, t2.w).slerp(n2, r4);
    }
    static interpolate(t2) {
      let n2 = r2.interpolate(t2);
      return new e5(n2.x, n2.y, n2.z, n2.w);
    }
    static lerp(t2, n2, r4) {
      return new e5(t2.x + r4 * (n2.x - t2.x), t2.y + r4 * (n2.y - t2.y), t2.z + r4 * (n2.z - t2.z), t2.w + r4 * (n2.w - t2.w));
    }
    static getAngle(e11, t2) {
      let n2 = e11.dot(t2);
      return Math.acos(Math.min(1, Math.max(-1, 2 * n2 * n2 - 1)));
    }
    static fromAxisAngle(t2, n2) {
      return new e5().resetToAxisAngle(t2, n2);
    }
    static fromEuler(t2, n2 = "YXZ") {
      return new e5().resetToEuler(t2, n2);
    }
  };
  var g = 1e-4;
  var _ = [
    1,
    0,
    0,
    0,
    0,
    1,
    0,
    0,
    0,
    0,
    1,
    0,
    0,
    0,
    0,
    1
  ];
  var v = function(e11) {
    return [
      "a11",
      "a12",
      "a13",
      "a14",
      "a21",
      "a22",
      "a23",
      "a24",
      "a31",
      "a32",
      "a33",
      "a34",
      "a41",
      "a42",
      "a43",
      "a44"
    ].indexOf(e11);
  };
  var y = function(e11, t2) {
    return isNaN(e11) ? _[v(t2)] : Number(e11);
  };
  var b = class e6 {
    constructor(...e11) {
      this.reset(...e11);
    }
    reset(...e11) {
      let [t2, n2, r4, i2, a2, o3, s3, c4, l4, u4, d4, f3, p3, m3, h3, g3] = e11;
      return this.a11 = y(t2, "a11"), this.a12 = y(n2, "a12"), this.a13 = y(r4, "a13"), this.a14 = y(i2, "a14"), this.a21 = y(a2, "a21"), this.a22 = y(o3, "a22"), this.a23 = y(s3, "a23"), this.a24 = y(c4, "a24"), this.a31 = y(l4, "a31"), this.a32 = y(u4, "a32"), this.a33 = y(d4, "a33"), this.a34 = y(f3, "a34"), this.a41 = y(p3, "a41"), this.a42 = y(m3, "a42"), this.a43 = y(h3, "a43"), this.a44 = y(g3, "a44"), this;
    }
    resetToMat4(e11) {
      return this.a11 = e11.a11, this.a12 = e11.a12, this.a13 = e11.a13, this.a14 = e11.a14, this.a21 = e11.a21, this.a22 = e11.a22, this.a23 = e11.a23, this.a24 = e11.a24, this.a31 = e11.a31, this.a32 = e11.a32, this.a33 = e11.a33, this.a34 = e11.a34, this.a41 = e11.a41, this.a42 = e11.a42, this.a43 = e11.a43, this.a44 = e11.a44, this;
    }
    resetToRotationTranslationScale(e11, t2, n2) {
      let r4, i2, a2, o3;
      Array.isArray(e11) ? [r4, i2, a2, o3] = e11 : { x: r4, y: i2, z: a2, w: o3 } = e11;
      let s3, c4, l4;
      Array.isArray(t2) ? [s3, c4, l4] = t2 : { x: s3, y: c4, z: l4 } = t2;
      let u4, d4, f3;
      Array.isArray(n2) ? [u4, d4, f3] = n2 : { x: u4, y: d4, z: f3 } = n2;
      let p3 = r4 + r4, m3 = i2 + i2, h3 = a2 + a2, g3 = r4 * p3, _3 = r4 * m3, v3 = r4 * h3, y3 = i2 * m3, b3 = i2 * h3, x2 = a2 * h3, S2 = o3 * p3, C2 = o3 * m3, w2 = o3 * h3;
      return this.a11 = (1 - (y3 + x2)) * u4, this.a12 = (_3 + w2) * u4, this.a13 = (v3 - C2) * u4, this.a14 = 0, this.a21 = (_3 - w2) * d4, this.a22 = (1 - (g3 + x2)) * d4, this.a23 = (b3 + S2) * d4, this.a24 = 0, this.a31 = (v3 + C2) * f3, this.a32 = (b3 - S2) * f3, this.a33 = (1 - (g3 + y3)) * f3, this.a34 = 0, this.a41 = s3, this.a42 = c4, this.a43 = l4, this.a44 = 1, this;
    }
    clone() {
      return new e6(this.a11, this.a12, this.a13, this.a14, this.a21, this.a22, this.a23, this.a24, this.a31, this.a32, this.a33, this.a34, this.a41, this.a42, this.a43, this.a44);
    }
    transpose() {
      let e11 = this.a12, t2 = this.a13, n2 = this.a14, r4 = this.a23, i2 = this.a24, a2 = this.a34;
      return this.a12 = this.a21, this.a13 = this.a31, this.a14 = this.a41, this.a21 = e11, this.a23 = this.a32, this.a24 = this.a42, this.a31 = t2, this.a32 = r4, this.a34 = this.a43, this.a41 = n2, this.a42 = i2, this.a43 = a2, this;
    }
    transposeNew() {
      return this.clone().transpose();
    }
    add(e11) {
      return this.a11 += e11.a11, this.a12 += e11.a12, this.a13 += e11.a13, this.a14 += e11.a14, this.a21 += e11.a21, this.a22 += e11.a22, this.a23 += e11.a23, this.a24 += e11.a24, this.a31 += e11.a31, this.a32 += e11.a32, this.a33 += e11.a33, this.a34 += e11.a34, this.a41 += e11.a41, this.a42 += e11.a42, this.a43 += e11.a43, this.a44 += e11.a44, this;
    }
    addNew(e11) {
      return this.clone().add(e11);
    }
    subtract(e11) {
      return this.a11 -= e11.a11, this.a12 -= e11.a12, this.a13 -= e11.a13, this.a14 -= e11.a14, this.a21 -= e11.a21, this.a22 -= e11.a22, this.a23 -= e11.a23, this.a24 -= e11.a24, this.a31 -= e11.a31, this.a32 -= e11.a32, this.a33 -= e11.a33, this.a34 -= e11.a34, this.a41 -= e11.a41, this.a42 -= e11.a42, this.a43 -= e11.a43, this.a44 -= e11.a44, this;
    }
    subtractNew(e11) {
      return this.clone().subtract(e11);
    }
    multiply(e11) {
      let t2 = this.a11, n2 = this.a12, r4 = this.a13, i2 = this.a14, a2 = this.a21, o3 = this.a22, s3 = this.a23, c4 = this.a24, l4 = this.a31, u4 = this.a32, d4 = this.a33, f3 = this.a34, p3 = this.a41, m3 = this.a42, h3 = this.a43, g3 = this.a44, _3 = e11.a11, v3 = e11.a12, y3 = e11.a13, b3 = e11.a14, x2 = e11.a21, S2 = e11.a22, C2 = e11.a23, w2 = e11.a24, T2 = e11.a31, E2 = e11.a32, D2 = e11.a33, O2 = e11.a34, k2 = e11.a41, A2 = e11.a42, j2 = e11.a43, M2 = e11.a44;
      return this.a11 = _3 * t2 + v3 * a2 + y3 * l4 + b3 * p3, this.a12 = _3 * n2 + v3 * o3 + y3 * u4 + b3 * m3, this.a13 = _3 * r4 + v3 * s3 + y3 * d4 + b3 * h3, this.a14 = _3 * i2 + v3 * c4 + y3 * f3 + b3 * g3, this.a21 = x2 * t2 + S2 * a2 + C2 * l4 + w2 * p3, this.a22 = x2 * n2 + S2 * o3 + C2 * u4 + w2 * m3, this.a23 = x2 * r4 + S2 * s3 + C2 * d4 + w2 * h3, this.a24 = x2 * i2 + S2 * c4 + C2 * f3 + w2 * g3, this.a31 = T2 * t2 + E2 * a2 + D2 * l4 + O2 * p3, this.a32 = T2 * n2 + E2 * o3 + D2 * u4 + O2 * m3, this.a33 = T2 * r4 + E2 * s3 + D2 * d4 + O2 * h3, this.a34 = T2 * i2 + E2 * c4 + D2 * f3 + O2 * g3, this.a41 = k2 * t2 + A2 * a2 + j2 * l4 + M2 * p3, this.a42 = k2 * n2 + A2 * o3 + j2 * u4 + M2 * m3, this.a43 = k2 * r4 + A2 * s3 + j2 * d4 + M2 * h3, this.a44 = k2 * i2 + A2 * c4 + j2 * f3 + M2 * g3, this;
    }
    multiplyNew(e11) {
      return this.clone().multiply(e11);
    }
    multiplyScalar(e11) {
      return this.a11 *= e11, this.a12 *= e11, this.a13 *= e11, this.a14 *= e11, this.a21 *= e11, this.a22 *= e11, this.a23 *= e11, this.a24 *= e11, this.a31 *= e11, this.a32 *= e11, this.a33 *= e11, this.a34 *= e11, this.a41 *= e11, this.a42 *= e11, this.a43 *= e11, this.a44 *= e11, this;
    }
    multiplyScalarNew(e11) {
      return this.clone().multiplyScalar(e11);
    }
    scale(e11) {
      return this.multiplyScalar(e11);
    }
    scaleNew(e11) {
      return this.multiplyScalarNew(e11);
    }
    scaleByVec3(e11) {
      let [t2, n2, r4] = Array.isArray(e11) ? e11 : [
        e11.x,
        e11.y,
        e11.z
      ];
      return this.a11 *= t2, this.a12 *= t2, this.a13 *= t2, this.a14 *= t2, this.a21 *= n2, this.a22 *= n2, this.a23 *= n2, this.a24 *= n2, this.a31 *= r4, this.a32 *= r4, this.a33 *= r4, this.a34 *= r4, this;
    }
    scaleByVec3New(e11) {
      return this.clone().scaleByVec3(e11);
    }
    transform(e11) {
      let t2 = Array.isArray(e11) ? e11 : [
        e11.x,
        e11.y,
        e11.z
      ];
      return this.a41 += t2[0], this.a42 += t2[1], this.a43 += t2[2], this;
    }
    transformNew(e11) {
      return this.clone().transform(e11);
    }
    transformTo(e11) {
      let t2 = Array.isArray(e11) ? e11 : [
        e11.x,
        e11.y,
        e11.z
      ];
      return this.a41 = t2[0], this.a42 = t2[1], this.a43 = t2[2], this;
    }
    transformToNew(e11) {
      return this.clone().transformTo(e11);
    }
    translate(e11) {
      let t2 = Array.isArray(e11) ? e11 : [
        e11.x,
        e11.y,
        e11.z
      ], n2 = t2[0], r4 = t2[1], i2 = t2[2], a2 = this.a11, o3 = this.a12, s3 = this.a13, c4 = this.a14, l4 = this.a21, u4 = this.a22, d4 = this.a23, f3 = this.a24, p3 = this.a31, m3 = this.a32, h3 = this.a33, g3 = this.a34, _3 = this.a41, v3 = this.a42, y3 = this.a43, b3 = this.a44;
      return this.a41 = a2 * n2 + l4 * r4 + p3 * i2 + _3, this.a42 = o3 * n2 + u4 * r4 + m3 * i2 + v3, this.a43 = s3 * n2 + d4 * r4 + h3 * i2 + y3, this.a44 = c4 * n2 + f3 * r4 + g3 * i2 + b3, this;
    }
    translateNew(e11) {
      return this.clone().translate(e11);
    }
    rotate(e11, t2) {
      let n2, r4, i2;
      Array.isArray(t2) ? [n2, r4, i2] = t2 : { x: n2, y: r4, z: i2 } = t2;
      let a2 = Math.hypot(n2, r4, i2);
      if (a2 < g) return this;
      a2 = 1 / a2;
      let o3 = n2 * a2, s3 = r4 * a2, c4 = i2 * a2, l4 = Math.sin(e11), u4 = Math.cos(e11), d4 = 1 - u4, f3 = this.a11, p3 = this.a12, m3 = this.a13, h3 = this.a14, _3 = this.a21, v3 = this.a22, y3 = this.a23, b3 = this.a24, x2 = this.a31, S2 = this.a32, C2 = this.a33, w2 = this.a34, T2 = o3 * o3 * d4 + u4, E2 = s3 * o3 * d4 + c4 * l4, D2 = c4 * o3 * d4 - s3 * l4, O2 = o3 * s3 * d4 - c4 * l4, k2 = s3 * s3 * d4 + u4, A2 = c4 * s3 * d4 + o3 * l4, j2 = o3 * c4 * d4 + s3 * l4, M2 = s3 * c4 * d4 - o3 * l4, N2 = c4 * c4 * d4 + u4;
      return this.a11 = f3 * T2 + _3 * E2 + x2 * D2, this.a12 = p3 * T2 + v3 * E2 + S2 * D2, this.a13 = m3 * T2 + y3 * E2 + C2 * D2, this.a14 = h3 * T2 + b3 * E2 + w2 * D2, this.a21 = f3 * O2 + _3 * k2 + x2 * A2, this.a22 = p3 * O2 + v3 * k2 + S2 * A2, this.a23 = m3 * O2 + y3 * k2 + C2 * A2, this.a24 = h3 * O2 + b3 * k2 + w2 * A2, this.a31 = f3 * j2 + _3 * M2 + x2 * N2, this.a32 = p3 * j2 + v3 * M2 + S2 * N2, this.a33 = m3 * j2 + y3 * M2 + C2 * N2, this.a34 = h3 * j2 + b3 * M2 + w2 * N2, this;
    }
    rotateNew(e11, t2) {
      return this.clone().rotate(e11, t2);
    }
    invert() {
      let e11 = this.a11, t2 = this.a12, n2 = this.a13, r4 = this.a14, i2 = this.a21, a2 = this.a22, o3 = this.a23, s3 = this.a24, c4 = this.a31, l4 = this.a32, u4 = this.a33, d4 = this.a34, f3 = this.a41, p3 = this.a42, m3 = this.a43, h3 = this.a44, g3 = e11 * a2 - t2 * i2, _3 = e11 * o3 - n2 * i2, v3 = e11 * s3 - r4 * i2, y3 = t2 * o3 - n2 * a2, b3 = t2 * s3 - r4 * a2, x2 = n2 * s3 - r4 * o3, S2 = c4 * p3 - l4 * f3, C2 = c4 * m3 - u4 * f3, w2 = c4 * h3 - d4 * f3, T2 = l4 * m3 - u4 * p3, E2 = l4 * h3 - d4 * p3, D2 = u4 * h3 - d4 * m3, O2 = g3 * D2 - _3 * E2 + v3 * T2 + y3 * w2 - b3 * C2 + x2 * S2;
      if (O2) {
        let k2 = 1 / O2;
        this.a11 = (a2 * D2 - o3 * E2 + s3 * T2) * k2, this.a12 = (n2 * E2 - t2 * D2 - r4 * T2) * k2, this.a13 = (p3 * x2 - m3 * b3 + h3 * y3) * k2, this.a14 = (u4 * b3 - l4 * x2 - d4 * y3) * k2, this.a21 = (o3 * w2 - i2 * D2 - s3 * C2) * k2, this.a22 = (e11 * D2 - n2 * w2 + r4 * C2) * k2, this.a23 = (m3 * v3 - f3 * x2 - h3 * _3) * k2, this.a24 = (c4 * x2 - u4 * v3 + d4 * _3) * k2, this.a31 = (i2 * E2 - a2 * w2 + s3 * S2) * k2, this.a32 = (t2 * w2 - e11 * E2 - r4 * S2) * k2, this.a33 = (f3 * b3 - p3 * v3 + h3 * g3) * k2, this.a34 = (l4 * v3 - c4 * b3 - d4 * g3) * k2, this.a41 = (a2 * C2 - i2 * T2 - o3 * S2) * k2, this.a42 = (e11 * T2 - t2 * C2 + n2 * S2) * k2, this.a43 = (p3 * _3 - f3 * y3 - m3 * g3) * k2, this.a44 = (c4 * y3 - l4 * _3 + u4 * g3) * k2;
      }
      return this;
    }
    invertNew() {
      return this.clone().invert();
    }
    toString() {
      return `
      ${this.a11}, ${this.a12}, ${this.a13}, ${this.a14},
      ${this.a21}, ${this.a22}, ${this.a23}, ${this.a24},
      ${this.a31}, ${this.a32}, ${this.a33}, ${this.a34},
      ${this.a41}, ${this.a42}, ${this.a43}, ${this.a44}
    `;
    }
    getTranslation(e11) {
      return e11.x = this.a41, e11.y = this.a42, e11.z = this.a43, e11;
    }
    getScaling(e11) {
      return e11.x = Math.hypot(this.a11, this.a12, this.a13), e11.y = Math.hypot(this.a21, this.a22, this.a23), e11.z = Math.hypot(this.a31, this.a32, this.a33), e11;
    }
    getRotation(e11) {
      let t2 = Math.hypot(this.a11, this.a12, this.a13), n2 = Math.hypot(this.a21, this.a22, this.a23), r4 = Math.hypot(this.a31, this.a32, this.a33);
      t2 = t2 === 0 ? 0 : 1 / t2, n2 = n2 === 0 ? 0 : 1 / n2, r4 = r4 === 0 ? 0 : 1 / r4;
      let i2 = this.a11 * t2, a2 = this.a12 * t2, o3 = this.a13 * t2, s3 = this.a21 * n2, c4 = this.a22 * n2, l4 = this.a23 * n2, u4 = this.a31 * r4, d4 = this.a32 * r4, f3 = this.a33 * r4, p3 = i2 + c4 + f3, m3 = 0;
      return p3 > 0 ? (m3 = Math.sqrt(p3 + 1) * 2, e11.x = (l4 - d4) / m3, e11.y = (u4 - o3) / m3, e11.z = (a2 - s3) / m3, e11.w = 0.25 * m3) : i2 > c4 && i2 > f3 ? (m3 = Math.sqrt(1 + i2 - c4 - f3) * 2, e11.x = 0.25 * m3, e11.y = (a2 + s3) / m3, e11.z = (u4 + o3) / m3, e11.w = (l4 - d4) / m3) : c4 > f3 ? (m3 = Math.sqrt(1 + c4 - i2 - f3) * 2, e11.x = (a2 + s3) / m3, e11.y = 0.25 * m3, e11.z = (l4 + d4) / m3, e11.w = (u4 - o3) / m3) : (m3 = Math.sqrt(1 + f3 - i2 - c4) * 2, e11.x = (u4 + o3) / m3, e11.y = (l4 + d4) / m3, e11.z = 0.25 * m3, e11.w = (a2 - s3) / m3), e11;
    }
    toArray(e11, t2 = 0) {
      return e11[t2] = this.a11, e11[t2 + 1] = this.a12, e11[t2 + 2] = this.a13, e11[t2 + 3] = this.a14, e11[t2 + 4] = this.a21, e11[t2 + 5] = this.a22, e11[t2 + 6] = this.a23, e11[t2 + 7] = this.a24, e11[t2 + 8] = this.a31, e11[t2 + 9] = this.a32, e11[t2 + 10] = this.a33, e11[t2 + 11] = this.a34, e11[t2 + 12] = this.a41, e11[t2 + 13] = this.a42, e11[t2 + 14] = this.a43, e11[t2 + 15] = this.a44, e11;
    }
    #e = 0;
    set a11(e11) {
      if (typeof e11 == "number") this.#e = e11;
      else throw TypeError("a11 should be a number");
    }
    get a11() {
      return this.#e || 0;
    }
    #t = 0;
    set a12(e11) {
      if (typeof e11 == "number") this.#t = e11;
      else throw TypeError("a12 should be a number");
    }
    get a12() {
      return this.#t || 0;
    }
    #n = 0;
    set a13(e11) {
      if (typeof e11 == "number") this.#n = e11;
      else throw TypeError("a13 should be a number");
    }
    get a13() {
      return this.#n || 0;
    }
    #r = 0;
    set a14(e11) {
      if (typeof e11 == "number") this.#r = e11;
      else throw TypeError("a14 should be a number");
    }
    get a14() {
      return this.#r || 0;
    }
    #i = 0;
    set a21(e11) {
      if (typeof e11 == "number") this.#i = e11;
      else throw TypeError("a21 should be a number");
    }
    get a21() {
      return this.#i || 0;
    }
    #a = 0;
    set a22(e11) {
      if (typeof e11 == "number") this.#a = e11;
      else throw TypeError("a22 should be a number");
    }
    get a22() {
      return this.#a || 0;
    }
    #o = 0;
    set a23(e11) {
      if (typeof e11 == "number") this.#o = e11;
      else throw TypeError("a23 should be a number");
    }
    get a23() {
      return this.#o || 0;
    }
    #s = 0;
    set a24(e11) {
      if (typeof e11 == "number") this.#s = e11;
      else throw TypeError("a24 should be a number");
    }
    get a24() {
      return this.#s || 0;
    }
    #c = 0;
    set a31(e11) {
      if (typeof e11 == "number") this.#c = e11;
      else throw TypeError("a31 should be a number");
    }
    get a31() {
      return this.#c || 0;
    }
    #l = 0;
    set a32(e11) {
      if (typeof e11 == "number") this.#l = e11;
      else throw TypeError("a32 should be a number");
    }
    get a32() {
      return this.#l || 0;
    }
    #u = 0;
    set a33(e11) {
      if (typeof e11 == "number") this.#u = e11;
      else throw TypeError("a33 should be a number");
    }
    get a33() {
      return this.#u || 0;
    }
    #d = 0;
    set a34(e11) {
      if (typeof e11 == "number") this.#d = e11;
      else throw TypeError("a34 should be a number");
    }
    get a34() {
      return this.#d || 0;
    }
    #f = 0;
    set a41(e11) {
      if (typeof e11 == "number") this.#f = e11;
      else throw TypeError("a41 should be a number");
    }
    get a41() {
      return this.#f || 0;
    }
    #p = 0;
    set a42(e11) {
      if (typeof e11 == "number") this.#p = e11;
      else throw TypeError("a42 should be a number");
    }
    get a42() {
      return this.#p || 0;
    }
    #m = 0;
    set a43(e11) {
      if (typeof e11 == "number") this.#m = e11;
      else throw TypeError("a43 should be a number");
    }
    get a43() {
      return this.#m || 0;
    }
    #h = 0;
    set a44(e11) {
      if (typeof e11 == "number") this.#h = e11;
      else throw TypeError("a44 should be a number");
    }
    get a44() {
      return this.#h || 0;
    }
    get frobeniusnorm() {
      return Math.hypot(...this.array);
    }
    get translation() {
      return this.getTranslation(new u());
    }
    get scaling() {
      return this.getScaling(new u());
    }
    get rotation() {
      return this.getRotation(new h());
    }
    get determinantFunction() {
      let e11 = this.a11 * this.a22 - this.a12 * this.a21, t2 = this.a11 * this.a23 - this.a13 * this.a21, n2 = this.a11 * this.a24 - this.a14 * this.a21, r4 = this.a12 * this.a23 - this.a13 * this.a22, i2 = this.a12 * this.a24 - this.a14 * this.a22, a2 = this.a13 * this.a24 - this.a14 * this.a23, o3 = this.a31 * this.a42 - this.a32 * this.a41, s3 = this.a31 * this.a43 - this.a33 * this.a41, c4 = this.a31 * this.a44 - this.a34 * this.a41, l4 = this.a32 * this.a43 - this.a33 * this.a42, u4 = this.a32 * this.a44 - this.a34 * this.a42, d4 = this.a33 * this.a44 - this.a34 * this.a43;
      return {
        f: {
          b00: e11,
          b01: t2,
          b02: n2,
          b03: r4,
          b04: i2,
          b05: a2,
          b06: o3,
          b07: s3,
          b08: c4,
          b09: l4,
          b10: u4,
          b11: d4
        },
        determinant: e11 * d4 - t2 * u4 + n2 * l4 + r4 * c4 - i2 * s3 + a2 * o3
      };
    }
    get determinant() {
      let e11 = this.a11, t2 = this.a12, n2 = this.a13, r4 = this.a14, i2 = this.a21, a2 = this.a22, o3 = this.a23, s3 = this.a24, c4 = this.a31, l4 = this.a32, u4 = this.a33, d4 = this.a34, f3 = this.a41, p3 = this.a42, m3 = this.a43, h3 = this.a44, g3 = e11 * a2 - t2 * i2, _3 = e11 * o3 - n2 * i2, v3 = e11 * s3 - r4 * i2, y3 = t2 * o3 - n2 * a2, b3 = t2 * s3 - r4 * a2, x2 = n2 * s3 - r4 * o3, S2 = c4 * p3 - l4 * f3, C2 = c4 * m3 - u4 * f3, w2 = c4 * h3 - d4 * f3, T2 = l4 * m3 - u4 * p3, E2 = l4 * h3 - d4 * p3;
      return g3 * (u4 * h3 - d4 * m3) - _3 * E2 + v3 * T2 + y3 * w2 - b3 * C2 + x2 * S2;
    }
    get array() {
      return [
        this.a11,
        this.a12,
        this.a13,
        this.a14,
        this.a21,
        this.a22,
        this.a23,
        this.a24,
        this.a31,
        this.a32,
        this.a33,
        this.a34,
        this.a41,
        this.a42,
        this.a43,
        this.a44
      ];
    }
    static fromRotation(t2, n2) {
      return new e6().rotate(t2, n2);
    }
    static fromXRotation(t2) {
      let n2 = Math.sin(t2), r4 = Math.cos(t2);
      return new e6(1, 0, 0, 0, 0, r4, n2, 0, 0, -n2, r4, 0, 0, 0, 0, 1);
    }
    static fromYRotation(t2) {
      let n2 = Math.sin(t2), r4 = Math.cos(t2);
      return new e6(r4, 0, -n2, 0, 0, 1, 0, 0, n2, 0, r4, 0, 0, 0, 0, 1);
    }
    static fromZRotation(t2) {
      let n2 = Math.sin(t2), r4 = Math.cos(t2);
      return new e6(r4, n2, 0, 0, -n2, r4, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1);
    }
    static fromScalingVec3(t2) {
      let n2 = Array.isArray(t2) ? t2 : [
        t2.x,
        t2.y,
        t2.z
      ];
      return new e6(n2[0], 0, 0, 0, 0, n2[1], 0, 0, 0, 0, n2[2], 0, 0, 0, 0, 1);
    }
    static fromTranslatingVec3(t2) {
      let n2 = Array.isArray(t2) ? t2 : [
        t2.x,
        t2.y,
        t2.z
      ];
      return new e6(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, n2[0], n2[1], n2[2], 1);
    }
    static fromQuat(t2) {
      let n2 = Array.isArray(t2) ? t2 : [
        t2.x,
        t2.y,
        t2.z,
        t2.w
      ], [r4, i2, a2, o3] = n2, [s3, c4, l4] = n2.map((e11) => e11 * 2), u4 = r4 * s3, d4 = i2 * s3, f3 = i2 * c4, p3 = a2 * s3, m3 = a2 * c4, h3 = a2 * l4, g3 = o3 * s3, _3 = o3 * c4, v3 = o3 * l4;
      return new e6(1 - f3 - h3, d4 + v3, p3 - _3, 0, d4 - v3, 1 - u4 - h3, m3 + g3, 0, p3 + _3, m3 - g3, 1 - u4 - f3, 0, 0, 0, 0, 1);
    }
    static fromRotationTranslationScale(t2, n2, r4) {
      return new e6().resetToRotationTranslationScale(t2, n2, r4);
    }
    static fromRotationTranslationScaleOrigin(t2, n2, r4, i2) {
      let a2 = Array.isArray(t2) ? t2 : [
        t2.x,
        t2.y,
        t2.z,
        t2.w
      ], o3 = Array.isArray(n2) ? n2 : [
        n2.x,
        n2.y,
        n2.z
      ], s3 = Array.isArray(r4) ? r4 : [
        r4.x,
        r4.y,
        r4.z
      ], c4 = Array.isArray(i2) ? i2 : [
        i2.x,
        i2.y,
        i2.z
      ], l4 = a2[0] + a2[0], u4 = a2[1] + a2[1], d4 = a2[2] + a2[2], f3 = a2[0] * l4, p3 = a2[0] * u4, m3 = a2[0] * d4, h3 = a2[1] * u4, g3 = a2[1] * d4, _3 = a2[2] * d4, v3 = a2[3] * l4, y3 = a2[3] * u4, b3 = a2[3] * d4, x2 = s3[0], S2 = s3[1], C2 = s3[2], w2 = c4[0], T2 = c4[1], E2 = c4[2], D2 = (1 - (h3 + _3)) * x2, O2 = (p3 + b3) * x2, k2 = (m3 - y3) * x2, A2 = (p3 - b3) * S2, j2 = (1 - (f3 + _3)) * S2, M2 = (g3 + v3) * S2, N2 = (m3 + y3) * C2, P2 = (g3 - v3) * C2, F2 = (1 - (f3 + h3)) * C2;
      return new e6(D2, O2, k2, 0, A2, j2, M2, 0, N2, P2, F2, 0, o3[0] + w2 - (D2 * w2 + A2 * T2 + N2 * E2), o3[1] + T2 - (O2 * w2 + j2 * T2 + P2 * E2), o3[2] + E2 - (k2 * w2 + M2 * T2 + F2 * E2), 1);
    }
    static frustum(t2, n2, r4, i2, a2, o3) {
      let s3 = 1 / (n2 - t2), c4 = 1 / (i2 - r4), l4 = 1 / (a2 - o3);
      return new e6(a2 * 2 * s3, 0, 0, 0, 0, a2 * 2 * c4, 0, 0, (n2 + t2) * s3, (i2 + r4) * c4, (o3 + a2) * l4, -1, 0, 0, o3 * a2 * 2 * l4, 0);
    }
    static perspective(t2, n2, r4, i2) {
      let a2 = 1 / Math.tan(t2 / 2), o3, s3, c4;
      return i2 != null && i2 !== Infinity ? (o3 = 1 / (r4 - i2), s3 = (i2 + r4) * o3, c4 = 2 * i2 * r4 * o3) : (s3 = -1, c4 = -2 * r4), new e6(a2 / n2, 0, 0, 0, 0, a2, 0, 0, 0, 0, s3, -1, 0, 0, c4, 0);
    }
    static ortho(t2, n2, r4, i2, a2, o3) {
      let s3 = 1 / (t2 - n2), c4 = 1 / (r4 - i2), l4 = 1 / (a2 - o3);
      return new e6(-2 * s3, 0, 0, 0, 0, -2 * c4, 0, 0, 0, 0, 2 * l4, 0, (t2 + n2) * s3, (i2 + r4) * c4, (o3 + a2) * l4, 1);
    }
    static lookAt(t2, r4, i2) {
      let a2 = Array.isArray(t2) ? t2 : [
        t2.x,
        t2.y,
        t2.z
      ], o3 = Array.isArray(r4) ? r4 : [
        r4.x,
        r4.y,
        r4.z
      ], s3 = Array.isArray(i2) ? i2 : [
        i2.x,
        i2.y,
        i2.z
      ], c4 = new u(...a2), l4 = new u(...o3), u4 = new u(...s3);
      if (Math.abs(c4.x - l4.x) < g && Math.abs(c4.y - l4.y) < g && Math.abs(c4.z - l4.z) < g) return new e6();
      let d4 = c4.subtractNew(l4), f3 = 1 / Math.hypot(d4.x, d4.y, d4.z);
      d4.x *= f3, d4.y *= f3, d4.z *= f3;
      let p3 = new u(u4.y * d4.z - u4.z * d4.y, u4.z * d4.x - u4.x * d4.z, u4.x * d4.y - u4.y * d4.x);
      f3 = Math.hypot(p3.x, p3.y, p3.z), f3 ? (f3 = 1 / f3, p3.x *= f3, p3.y *= f3, p3.z *= f3) : p3.reset(0, 0, 0);
      let m3 = new u(d4.y * p3.z - d4.z * p3.y, d4.z * p3.x - d4.x * p3.z, d4.x * p3.y - d4.y * p3.x);
      return f3 = Math.hypot(m3.x, m3.y, m3.z), f3 ? (f3 = 1 / f3, m3.x *= f3, m3.y *= f3, m3.z *= f3) : m3.reset(0, 0, 0), new e6(p3.x, m3.x, d4.x, 0, p3.y, m3.y, d4.y, 0, p3.z, m3.z, d4.z, 0, -(p3.x * c4.x + p3.y * c4.y + p3.z * c4.z), -(m3.x * c4.x + m3.y * c4.y + m3.z * c4.z), -(d4.x * c4.x + d4.y * c4.y + d4.z * c4.z), 1);
    }
    static targetTo(t2, r4, i2) {
      let a2 = Array.isArray(t2) ? t2 : [
        t2.x,
        t2.y,
        t2.z
      ], o3 = Array.isArray(r4) ? r4 : [
        r4.x,
        r4.y,
        r4.z
      ], s3 = Array.isArray(i2) ? i2 : [
        i2.x,
        i2.y,
        i2.z
      ], c4 = new u(...a2), l4 = new u(...o3), u4 = new u(...s3), d4 = c4.subtractNew(l4), f3 = d4.lengthSquared;
      f3 > 0 ? (f3 = 1 / Math.sqrt(f3), d4.x *= f3, d4.y *= f3, d4.z *= f3) : d4.z = 1;
      let p3 = new u(u4.y * d4.z - u4.z * d4.y, u4.z * d4.x - u4.x * d4.z, u4.x * d4.y - u4.y * d4.x);
      return f3 = p3.lengthSquared, f3 === 0 && (u4.z ? u4.x += 1e-6 : u4.y ? u4.z += 1e-6 : u4.y += 1e-6, p3.reset(u4.y * d4.z - u4.z * d4.y, u4.z * d4.x - u4.x * d4.z, u4.x * d4.y - u4.y * d4.x), f3 = p3.lengthSquared), f3 = 1 / Math.sqrt(f3), p3.x *= f3, p3.y *= f3, p3.z *= f3, new e6(p3.x, p3.y, p3.z, 0, d4.y * p3.z - d4.z * p3.y, d4.z * p3.x - d4.x * p3.z, d4.x * p3.y - d4.y * p3.x, 0, d4.x, d4.y, d4.z, 0, c4.x, c4.y, c4.z, 1);
    }
    [Symbol.iterator]() {
      return this.array[Symbol.iterator]();
    }
  };

  // node_modules/wtc-gl/dist/wtc-gl.js
  function o2(e11, t2, n2) {
    let r4 = t2.a11, i2 = t2.a12, a2 = t2.a13, o3 = t2.a14, s3 = t2.a21, c4 = t2.a22, l4 = t2.a23, u4 = t2.a24, d4 = t2.a31, f3 = t2.a32, p3 = t2.a33, m3 = t2.a34, h3 = t2.a41, g3 = t2.a42, _3 = t2.a43, v3 = t2.a44, y3 = n2.a11, b3 = n2.a12, x2 = n2.a13, S2 = n2.a14, C2 = n2.a21, w2 = n2.a22, T2 = n2.a23, E2 = n2.a24, D2 = n2.a31, O2 = n2.a32, k2 = n2.a33, A2 = n2.a34, j2 = n2.a41, M2 = n2.a42, N2 = n2.a43, P2 = n2.a44;
    return e11.a11 = y3 * r4 + b3 * s3 + x2 * d4 + S2 * h3, e11.a12 = y3 * i2 + b3 * c4 + x2 * f3 + S2 * g3, e11.a13 = y3 * a2 + b3 * l4 + x2 * p3 + S2 * _3, e11.a14 = y3 * o3 + b3 * u4 + x2 * m3 + S2 * v3, e11.a21 = C2 * r4 + w2 * s3 + T2 * d4 + E2 * h3, e11.a22 = C2 * i2 + w2 * c4 + T2 * f3 + E2 * g3, e11.a23 = C2 * a2 + w2 * l4 + T2 * p3 + E2 * _3, e11.a24 = C2 * o3 + w2 * u4 + T2 * m3 + E2 * v3, e11.a31 = D2 * r4 + O2 * s3 + k2 * d4 + A2 * h3, e11.a32 = D2 * i2 + O2 * c4 + k2 * f3 + A2 * g3, e11.a33 = D2 * a2 + O2 * l4 + k2 * p3 + A2 * _3, e11.a34 = D2 * o3 + O2 * u4 + k2 * m3 + A2 * v3, e11.a41 = j2 * r4 + M2 * s3 + N2 * d4 + P2 * h3, e11.a42 = j2 * i2 + M2 * c4 + N2 * f3 + P2 * g3, e11.a43 = j2 * a2 + M2 * l4 + N2 * p3 + P2 * _3, e11.a44 = j2 * o3 + M2 * u4 + N2 * m3 + P2 * v3, e11;
  }
  function s2(e11, t2) {
    let n2 = t2.a11, r4 = t2.a12, i2 = t2.a13, a2 = t2.a14, o3 = t2.a21, s3 = t2.a22, c4 = t2.a23, l4 = t2.a24, u4 = t2.a31, d4 = t2.a32, f3 = t2.a33, p3 = t2.a34, m3 = t2.a41, h3 = t2.a42, g3 = t2.a43, _3 = t2.a44, v3 = n2 * s3 - r4 * o3, y3 = n2 * c4 - i2 * o3, b3 = n2 * l4 - a2 * o3, x2 = r4 * c4 - i2 * s3, S2 = r4 * l4 - a2 * s3, C2 = i2 * l4 - a2 * c4, w2 = u4 * h3 - d4 * m3, T2 = u4 * g3 - f3 * m3, E2 = u4 * _3 - p3 * m3, D2 = d4 * g3 - f3 * h3, O2 = d4 * _3 - p3 * h3, k2 = f3 * _3 - p3 * g3, A2 = v3 * k2 - y3 * O2 + b3 * D2 + x2 * E2 - S2 * T2 + C2 * w2;
    if (!A2) return false;
    let j2 = 1 / A2;
    return e11.a11 = (s3 * k2 - c4 * O2 + l4 * D2) * j2, e11.a12 = (i2 * O2 - r4 * k2 - a2 * D2) * j2, e11.a13 = (h3 * C2 - g3 * S2 + _3 * x2) * j2, e11.a14 = (f3 * S2 - d4 * C2 - p3 * x2) * j2, e11.a21 = (c4 * E2 - o3 * k2 - l4 * T2) * j2, e11.a22 = (n2 * k2 - i2 * E2 + a2 * T2) * j2, e11.a23 = (g3 * b3 - m3 * C2 - _3 * y3) * j2, e11.a24 = (u4 * C2 - f3 * b3 + p3 * y3) * j2, e11.a31 = (o3 * O2 - s3 * E2 + l4 * w2) * j2, e11.a32 = (r4 * E2 - n2 * O2 - a2 * w2) * j2, e11.a33 = (m3 * S2 - h3 * b3 + _3 * v3) * j2, e11.a34 = (d4 * b3 - u4 * S2 - p3 * v3) * j2, e11.a41 = (s3 * T2 - o3 * D2 - c4 * w2) * j2, e11.a42 = (n2 * D2 - r4 * T2 + i2 * w2) * j2, e11.a43 = (h3 * y3 - m3 * x2 - g3 * v3) * j2, e11.a44 = (u4 * x2 - d4 * y3 + f3 * v3) * j2, true;
  }
  function c3(e11) {
    let t2 = e11.a11 * e11.a22 - e11.a12 * e11.a21, n2 = e11.a11 * e11.a23 - e11.a13 * e11.a21, r4 = e11.a11 * e11.a24 - e11.a14 * e11.a21, i2 = e11.a12 * e11.a23 - e11.a13 * e11.a22, a2 = e11.a12 * e11.a24 - e11.a14 * e11.a22, o3 = e11.a13 * e11.a24 - e11.a14 * e11.a23, s3 = e11.a31 * e11.a42 - e11.a32 * e11.a41, c4 = e11.a31 * e11.a43 - e11.a33 * e11.a41, l4 = e11.a31 * e11.a44 - e11.a34 * e11.a41, u4 = e11.a32 * e11.a43 - e11.a33 * e11.a42, d4 = e11.a32 * e11.a44 - e11.a34 * e11.a42;
    return t2 * (e11.a33 * e11.a44 - e11.a34 * e11.a43) - n2 * d4 + r4 * u4 + i2 * l4 - a2 * c4 + o3 * s3;
  }
  function l3(e11, t2, n2, r4) {
    let i2 = t2.x, a2 = t2.y, o3 = t2.z, s3 = t2.w, c4 = i2 + i2, l4 = a2 + a2, u4 = o3 + o3, d4 = i2 * c4, f3 = i2 * l4, p3 = i2 * u4, m3 = a2 * l4, h3 = a2 * u4, g3 = o3 * u4, _3 = s3 * c4, v3 = s3 * l4, y3 = s3 * u4, b3 = r4.x, x2 = r4.y, S2 = r4.z;
    return e11.a11 = (1 - (m3 + g3)) * b3, e11.a12 = (f3 + y3) * b3, e11.a13 = (p3 - v3) * b3, e11.a14 = 0, e11.a21 = (f3 - y3) * x2, e11.a22 = (1 - (d4 + g3)) * x2, e11.a23 = (h3 + _3) * x2, e11.a24 = 0, e11.a31 = (p3 + v3) * S2, e11.a32 = (h3 - _3) * S2, e11.a33 = (1 - (d4 + m3)) * S2, e11.a34 = 0, e11.a41 = n2.x, e11.a42 = n2.y, e11.a43 = n2.z, e11.a44 = 1, e11;
  }
  function u3(e11, t2) {
    let n2 = t2.a11, r4 = t2.a12, i2 = t2.a13, a2 = t2.a14, o3 = t2.a21, s3 = t2.a22, c4 = t2.a23, l4 = t2.a24, u4 = t2.a31, d4 = t2.a32, f3 = t2.a33, p3 = t2.a34, m3 = t2.a41, h3 = t2.a42, g3 = t2.a43, _3 = t2.a44, v3 = n2 * s3 - r4 * o3, y3 = n2 * c4 - i2 * o3, b3 = n2 * l4 - a2 * o3, x2 = r4 * c4 - i2 * s3, S2 = r4 * l4 - a2 * s3, C2 = i2 * l4 - a2 * c4, w2 = u4 * h3 - d4 * m3, T2 = u4 * g3 - f3 * m3, E2 = u4 * _3 - p3 * m3, D2 = d4 * g3 - f3 * h3, O2 = d4 * _3 - p3 * h3, k2 = f3 * _3 - p3 * g3, A2 = v3 * k2 - y3 * O2 + b3 * D2 + x2 * E2 - S2 * T2 + C2 * w2;
    if (!A2) return false;
    let j2 = 1 / A2;
    return e11.a11 = (s3 * k2 - c4 * O2 + l4 * D2) * j2, e11.a12 = (c4 * E2 - o3 * k2 - l4 * T2) * j2, e11.a13 = (o3 * O2 - s3 * E2 + l4 * w2) * j2, e11.a21 = (i2 * O2 - r4 * k2 - a2 * D2) * j2, e11.a22 = (n2 * k2 - i2 * E2 + a2 * T2) * j2, e11.a23 = (r4 * E2 - n2 * O2 - a2 * w2) * j2, e11.a31 = (h3 * C2 - g3 * S2 + _3 * x2) * j2, e11.a32 = (g3 * b3 - m3 * C2 - _3 * y3) * j2, e11.a33 = (m3 * S2 - h3 * b3 + _3 * v3) * j2, true;
  }
  function d2(e11, t2) {
    let n2 = Math.sin(t2.x * 0.5), r4 = Math.cos(t2.x * 0.5), i2 = Math.sin(t2.y * 0.5), a2 = Math.cos(t2.y * 0.5), o3 = Math.sin(t2.z * 0.5), s3 = Math.cos(t2.z * 0.5);
    return e11.x = n2 * a2 * s3 + r4 * i2 * o3, e11.y = r4 * i2 * s3 - n2 * a2 * o3, e11.z = r4 * a2 * o3 - n2 * i2 * s3, e11.w = r4 * a2 * s3 + n2 * i2 * o3, e11;
  }
  function f2(e11, t2) {
    return t2[0] = e11.a11, t2[1] = e11.a12, t2[2] = e11.a13, t2[3] = e11.a14, t2[4] = e11.a21, t2[5] = e11.a22, t2[6] = e11.a23, t2[7] = e11.a24, t2[8] = e11.a31, t2[9] = e11.a32, t2[10] = e11.a33, t2[11] = e11.a34, t2[12] = e11.a41, t2[13] = e11.a42, t2[14] = e11.a43, t2[15] = e11.a44, t2;
  }
  function p2(e11, t2) {
    return t2[0] = e11.a11, t2[1] = e11.a12, t2[2] = e11.a13, t2[3] = e11.a21, t2[4] = e11.a22, t2[5] = e11.a23, t2[6] = e11.a31, t2[7] = e11.a32, t2[8] = e11.a33, t2;
  }
  var m2 = class {
    parent;
    name = "";
    children;
    visible;
    matrix;
    worldMatrix;
    matrixAutoUpdate;
    worldMatrixNeedsUpdate = false;
    position;
    quaternion;
    scale;
    rotation;
    up;
    constructor() {
      this.parent = null, this.children = [], this.visible = true, this.matrix = new b(), this.worldMatrix = new b(), this.matrixAutoUpdate = true, this.position = new u(), this.quaternion = new h(), this.scale = new u(1, 1, 1), this.rotation = new u(), this.up = new u(0, 1, 0);
    }
    updateRotation() {
      d2(this.quaternion, this.rotation);
    }
    updateQuaternion() {
      let e11 = b.fromQuat(this.quaternion);
      this.rotation = u.fromRotationMatrix(e11) || new u();
    }
    setParent(e11, t2 = true) {
      this.parent && e11 !== this.parent && this.parent.removeChild(this, false), this.parent = e11, t2 && e11 && e11.addChild(this, false);
    }
    addChild(e11, t2 = true) {
      ~this.children.indexOf(e11) || this.children.push(e11), t2 && e11.setParent(this, false);
    }
    removeChild(e11, t2 = true) {
      ~this.children.indexOf(e11) && this.children.splice(this.children.indexOf(e11), 1), t2 && e11.setParent(null, false);
    }
    updateMatrixWorld(e11) {
      this.matrixAutoUpdate && this.updateMatrix(), (this.worldMatrixNeedsUpdate || e11) && (this.parent === null || this.parent === void 0 ? this.worldMatrix.resetToMat4(this.matrix) : o2(this.worldMatrix, this.parent.worldMatrix, this.matrix), this.worldMatrixNeedsUpdate = false, e11 = true);
      for (let t2 = 0, n2 = this.children.length; t2 < n2; t2++) this.children[t2].updateMatrixWorld(e11);
    }
    updateMatrix() {
      l3(this.matrix, this.quaternion, this.position, this.scale), this.worldMatrixNeedsUpdate = true;
    }
    traverse(e11) {
      if (!e11(this)) for (let t2 = 0, n2 = this.children.length; t2 < n2; t2++) this.children[t2].traverse(e11);
    }
    decompose() {
      this.position = this.matrix.translation, this.quaternion = this.matrix.rotation, this.scale = this.matrix.scaling;
      let e11 = b.fromQuat(this.quaternion);
      this.rotation = u.fromRotationMatrix(e11) || new u();
    }
    lookAt(e11, n2 = false) {
      this.matrix = n2 ? b.targetTo(this.position, e11, this.up) : b.targetTo(e11, this.position, this.up), this.quaternion = this.matrix.rotation;
      let r4 = b.fromQuat(this.quaternion);
      this.rotation = u.fromRotationMatrix(r4) || new u(), this.updateRotation();
    }
  };
  var h2 = 0;
  var g2 = class extends m2 {
    id;
    gl;
    program;
    frustumCulled;
    renderOrder = 0;
    zDepth = 0;
    constructor(e11, { frustumCulled: t2 = true, renderOrder: n2 = 0 } = {}) {
      super(), e11.canvas || console.error("WTCGLRenderingContext should be passed as the first argument to Object"), this.gl = e11, this.id = h2++, this.frustumCulled = t2, this.renderOrder = n2;
    }
    draw(...e11) {
    }
  };
  var _2 = class {
    dpr;
    #e = new l();
    alpha;
    colour;
    depth;
    stencil;
    premultipliedAlpha;
    autoClear;
    #t = [
      0,
      0,
      0,
      0
    ];
    gl;
    state;
    #n = /* @__PURE__ */ new Map();
    parameters;
    currentGeometry = "";
    currentProgram = -1;
    #r;
    contextLost = false;
    contextVersion = 0;
    onContextLost;
    onContextRestored;
    #i = /* @__PURE__ */ new Set();
    #a = /* @__PURE__ */ new WeakMap();
    constructor({ canvas: e11, width: t2 = 300, height: n2 = 150, dpr: i2 = Math.min(globalThis.devicePixelRatio ?? 1, 2), alpha: a2 = false, depth: o3 = true, stencil: s3 = false, antialias: c4 = false, premultipliedAlpha: l4 = false, preserveDrawingBuffer: u4 = false, powerPreference: d4 = "default", autoClear: f3 = true, clearColour: p3 } = {}) {
      let m3 = {
        alpha: a2,
        depth: o3,
        stencil: s3,
        antialias: c4,
        premultipliedAlpha: l4,
        preserveDrawingBuffer: u4,
        powerPreference: d4
      };
      this.#r = !e11, e11 ??= document.createElement("canvas"), this.dpr = i2, this.alpha = a2, this.colour = true, this.depth = o3, this.stencil = s3, this.premultipliedAlpha = l4, this.autoClear = f3;
      let h3 = e11.getContext("webgl2", m3);
      if (!h3) throw Error("Unable to create a WebGL2 context");
      this.gl = h3, this.gl.renderer = this, this.dimensions = new l(t2, n2), this.state = this.#o(), this.#s(), this.parameters = this.#c(), p3 && (this.clearColour = p3), e11.addEventListener("webglcontextlost", this.#u), e11.addEventListener("webglcontextrestored", this.#d);
    }
    #o() {
      return {
        blendFunc: {
          src: this.gl.ONE,
          dst: this.gl.ZERO
        },
        blendEquation: {
          modeRGB: this.gl.FUNC_ADD,
          modeAlpha: this.gl.FUNC_ADD
        },
        cullFace: null,
        frontFace: this.gl.CCW,
        depthMask: true,
        depthFunc: this.gl.LESS,
        premultiplyAlpha: false,
        flipY: false,
        unpackAlignment: 4,
        framebuffer: null,
        viewport: {
          width: null,
          height: null,
          x: 0,
          y: 0
        },
        scissor: {
          width: null,
          height: null,
          x: null,
          y: null
        },
        textureUnits: [],
        activeTextureUnit: 0,
        boundBuffer: null,
        uniformLocations: /* @__PURE__ */ new Map()
      };
    }
    #s() {
      this.getExtension("EXT_color_buffer_float"), this.getExtension("OES_texture_float_linear");
    }
    #c() {
      return {
        maxTextureUnits: this.gl.getParameter(this.gl.MAX_COMBINED_TEXTURE_IMAGE_UNITS),
        maxAnisotropy: this.#l()
      };
    }
    #l() {
      let e11 = this.getExtension("EXT_texture_filter_anisotropic");
      return e11 ? this.gl.getParameter(e11.MAX_TEXTURE_MAX_ANISOTROPY_EXT) : 0;
    }
    #u = (e11) => {
      e11.preventDefault(), this.contextLost = true, this.onContextLost?.();
    };
    #d = () => {
      this.state = this.#o(), this.#n.clear(), this.#s(), this.parameters = this.#c(), this.currentProgram = -1, this.currentGeometry = "", this.clearColour = this.#t, this.#f = true, this.#p = v2(), this.contextVersion++, this.contextLost = false;
      for (let e11 of this.#i) {
        let t2 = e11.deref();
        t2 ? t2.restoreContext() : this.#i.delete(e11);
      }
      this.onContextRestored?.();
    };
    track(e11) {
      if (this.#a.has(e11)) return;
      let t2 = new WeakRef(e11);
      this.#a.set(e11, t2), this.#i.add(t2);
    }
    untrack(e11) {
      let t2 = this.#a.get(e11);
      t2 && (this.#i.delete(t2), this.#a.delete(e11));
    }
    dispose() {
      let e11 = this.gl.canvas;
      e11.removeEventListener("webglcontextlost", this.#u), e11.removeEventListener("webglcontextrestored", this.#d), this.#i.clear(), this.state.uniformLocations.clear(), this.state.textureUnits = [], this.currentProgram = -1, this.currentGeometry = "", this.#r && this.getExtension("WEBGL_lose_context")?.loseContext();
    }
    set dimensions(e11) {
      this.#e = e11, this.gl.canvas.width = e11.width * this.dpr, this.gl.canvas.height = e11.height * this.dpr;
    }
    get dimensions() {
      return this.#e;
    }
    setViewport(e11, t2) {
      (this.state.viewport.width !== e11.width || this.state.viewport.height !== e11.height || this.state.viewport.x !== t2.x || this.state.viewport.y !== t2.y) && (this.state.viewport.width = e11.width, this.state.viewport.height = e11.height, this.state.viewport.x = t2.x, this.state.viewport.y = t2.y, this.gl.viewport(t2.x, t2.y, e11.width, e11.height));
    }
    setScissor(e11, t2) {
      let n2 = this.state.scissor;
      (n2.width !== e11.width || n2.height !== e11.height || n2.x !== t2.x || n2.y !== t2.y) && (n2.width = e11.width, n2.height = e11.height, n2.x = t2.x, n2.y = t2.y, this.gl.scissor(t2.x, t2.y, e11.width, e11.height));
    }
    enable(e11) {
      this.state[e11] !== true && (this.gl.enable(e11), this.state[e11] = true);
    }
    disable(e11) {
      this.state[e11] !== false && (this.gl.disable(e11), this.state[e11] = false);
    }
    setBlendFunc(e11, t2, n2, r4) {
      (this.state.blendFunc.src !== e11 || this.state.blendFunc.dst !== t2 || this.state.blendFunc.srcAlpha !== n2 || this.state.blendFunc.dstAlpha !== r4) && (this.state.blendFunc.src = e11, this.state.blendFunc.dst = t2, this.state.blendFunc.srcAlpha = n2, this.state.blendFunc.dstAlpha = r4, n2 !== void 0 && r4 !== void 0 ? this.gl.blendFuncSeparate(e11, t2, n2, r4) : this.gl.blendFunc(e11, t2));
    }
    setBlendEquation(e11, t2) {
      e11 ||= this.gl.FUNC_ADD, (this.state.blendEquation.modeRGB !== e11 || this.state.blendEquation.modeAlpha !== t2) && (this.state.blendEquation.modeRGB = e11, this.state.blendEquation.modeAlpha = t2, t2 === void 0 ? this.gl.blendEquation(e11) : this.gl.blendEquationSeparate(e11, t2));
    }
    set cullFace(e11) {
      this.state.cullFace !== e11 && (this.state.cullFace = e11, this.gl.cullFace(e11));
    }
    get cullFace() {
      return this.state.cullFace;
    }
    set frontFace(e11) {
      this.state.frontFace !== e11 && (this.state.frontFace = e11, this.gl.frontFace(e11));
    }
    get frontFace() {
      return this.state.frontFace;
    }
    set clearColour(e11) {
      this.#t = [
        e11[0],
        e11[1],
        e11[2],
        e11[3]
      ], this.gl.clearColor(e11[0], e11[1], e11[2], e11[3]);
    }
    get clearColour() {
      return [...this.#t];
    }
    set depthMask(e11) {
      this.state.depthMask !== e11 && (this.state.depthMask = e11, this.gl.depthMask(e11));
    }
    get depthMask() {
      return this.state.depthMask;
    }
    set depthFunc(e11) {
      this.state.depthFunc !== e11 && (this.state.depthFunc = e11, this.gl.depthFunc(e11));
    }
    get depthFunc() {
      return this.state.depthFunc;
    }
    #f = true;
    #p = v2();
    set colourWrite(e11) {
      this.#f !== e11 && (this.#f = e11, this.gl.colorMask(e11, e11, e11, e11));
    }
    get colourWrite() {
      return this.#f;
    }
    setStencil(e11) {
      let t2 = this.gl, n2 = this.#p;
      if (!e11) {
        n2.enabled &&= (t2.disable(t2.STENCIL_TEST), false);
        return;
      }
      let r4 = !n2.enabled;
      r4 && (t2.enable(t2.STENCIL_TEST), n2.enabled = true), (r4 || n2.func !== e11.func || n2.ref !== e11.ref || n2.mask !== e11.mask) && (t2.stencilFunc(e11.func, e11.ref, e11.mask), n2.func = e11.func, n2.ref = e11.ref, n2.mask = e11.mask), (r4 || n2.fail !== e11.fail || n2.zfail !== e11.zfail || n2.zpass !== e11.zpass) && (t2.stencilOp(e11.fail, e11.zfail, e11.zpass), n2.fail = e11.fail, n2.zfail = e11.zfail, n2.zpass = e11.zpass), (r4 || n2.writeMask !== e11.writeMask) && (t2.stencilMask(e11.writeMask), n2.writeMask = e11.writeMask);
    }
    set activeTexture(e11) {
      this.state.activeTextureUnit !== e11 && (this.state.activeTextureUnit = e11, this.gl.activeTexture(this.gl.TEXTURE0 + e11));
    }
    get activeTexture() {
      return this.state.activeTextureUnit;
    }
    bindFramebuffer({ target: e11 = this.gl.FRAMEBUFFER, buffer: t2 = null } = {}) {
      this.state.framebuffer !== t2 && (this.state.framebuffer = t2, this.gl.bindFramebuffer(e11, t2));
    }
    getExtension(e11) {
      return this.#n.has(e11) || this.#n.set(e11, this.gl.getExtension(e11)), this.#n.get(e11);
    }
    bindVertexArray(e11, t2 = "") {
      this.gl.bindVertexArray(e11), this.currentGeometry = t2;
    }
    sortOpaque(e11, t2) {
      return e11.renderOrder === t2.renderOrder ? e11.program?.id === t2.program?.id ? e11.zDepth === t2.zDepth ? t2.id - e11.id : e11.zDepth - t2.zDepth : (e11.program?.id ?? 0) - (t2.program?.id ?? 0) : e11.renderOrder - t2.renderOrder;
    }
    sortTransparent(e11, t2) {
      return e11.renderOrder === t2.renderOrder ? e11.zDepth === t2.zDepth ? t2.id - e11.id : t2.zDepth - e11.zDepth : e11.renderOrder - t2.renderOrder;
    }
    sortUI(e11, t2) {
      return e11.renderOrder === t2.renderOrder ? e11.program?.id === t2.program?.id ? t2.id - e11.id : (e11.program?.id ?? 0) - (t2.program?.id ?? 0) : e11.renderOrder - t2.renderOrder;
    }
    getRenderList({ scene: e11, camera: t2, frustumCull: n2, sort: r4 }) {
      return this.#x(e11, t2, n2, r4, {
        list: [],
        opaque: [],
        transparent: [],
        ui: []
      });
    }
    #m = {
      list: [],
      opaque: [],
      transparent: [],
      ui: []
    };
    #h = {};
    #g = 0;
    #_ = new l();
    #v = new l();
    #y = new l();
    #b = new l();
    #x(e11, t2, n2, r4, i2) {
      let { list: a2, opaque: o3, transparent: s3, ui: c4 } = i2;
      t2 && n2 && t2.updateFrustum();
      let l4 = y2(e11, n2 ? t2 : void 0, a2, 0);
      if (a2.length = l4, !r4) return a2;
      let u4 = 0, d4 = 0, f3 = 0, p3 = t2?.projectionViewMatrix;
      for (let e12 = 0; e12 < l4; e12++) {
        let t3 = a2[e12], { program: n3 } = t3;
        if (n3 && !n3.transparent ? o3[u4++] = t3 : n3?.depthTest ? s3[d4++] = t3 : c4[f3++] = t3, t3.renderOrder !== 0 || !n3?.depthTest || !p3) continue;
        let r5 = t3.worldMatrix, i3 = r5.a41, l5 = r5.a42, m4 = r5.a43, h3 = p3.a14 * i3 + p3.a24 * l5 + p3.a34 * m4 + p3.a44 || 1;
        t3.zDepth = (p3.a13 * i3 + p3.a23 * l5 + p3.a33 * m4 + p3.a43) / h3;
      }
      o3.length = u4, s3.length = d4, c4.length = f3, o3.sort(this.sortOpaque), s3.sort(this.sortTransparent), c4.sort(this.sortUI);
      let m3 = 0;
      for (let e12 = 0; e12 < u4; e12++) a2[m3++] = o3[e12];
      for (let e12 = 0; e12 < d4; e12++) a2[m3++] = s3[e12];
      for (let e12 = 0; e12 < f3; e12++) a2[m3++] = c4[e12];
      return a2;
    }
    render({ scene: e11, camera: t2, target: n2 = null, update: r4 = true, sort: i2 = true, frustumCull: a2 = true, clear: o3, viewport: s3, scissor: c4 }) {
      if (this.contextLost) return;
      n2 === null ? (this.bindFramebuffer(), s3 ? this.setViewport(...s3) : (this.#_.x = this.dimensions.x * this.dpr, this.#_.y = this.dimensions.y * this.dpr, this.setViewport(this.#_, this.#v))) : (this.bindFramebuffer(n2), s3 ? this.setViewport(...s3) : (this.#_.x = n2.width, this.#_.y = n2.height, this.setViewport(this.#_, this.#v)));
      let l4 = !!c4 && this.state[this.gl.SCISSOR_TEST] !== true;
      if (c4) {
        if (c4 === true) {
          let e12 = this.state.viewport;
          this.#y.x = e12.width ?? 0, this.#y.y = e12.height ?? 0, this.#b.x = e12.x ?? 0, this.#b.y = e12.y ?? 0, this.setScissor(this.#y, this.#b);
        } else this.setScissor(...c4);
        this.enable(this.gl.SCISSOR_TEST);
      }
      if (o3 || this.autoClear && o3 !== false) {
        let e12 = n2 ? n2.depth : this.depth, t3 = n2 ? n2.stencil : this.stencil;
        e12 && (this.enable(this.gl.DEPTH_TEST), this.depthMask = true), this.colour && (this.colourWrite = true), t3 && this.#p.writeMask !== 255 && (this.gl.stencilMask(255), this.#p.writeMask = 255), this.gl.clear((this.colour ? this.gl.COLOR_BUFFER_BIT : 0) | (e12 ? this.gl.DEPTH_BUFFER_BIT : 0) | (t3 ? this.gl.STENCIL_BUFFER_BIT : 0));
      }
      r4 && e11.updateMatrixWorld(), t2 && t2.updateMatrixWorld();
      let u4 = this.#g > 0, d4 = this.#x(e11, t2, a2, i2, u4 ? {
        list: [],
        opaque: [],
        transparent: [],
        ui: []
      } : this.#m), f3 = u4 ? { camera: t2 } : this.#h;
      f3.camera = t2, this.#g++;
      try {
        for (let e12 = 0; e12 < d4.length; e12++) d4[e12].draw(f3);
      } finally {
        this.#g--, f3.camera = void 0, l4 && this.disable(this.gl.SCISSOR_TEST);
      }
    }
  };
  function v2() {
    return {
      enabled: false,
      func: 519,
      ref: 0,
      mask: 255,
      writeMask: 255,
      fail: 7680,
      zfail: 7680,
      zpass: 7680
    };
  }
  function y2(e11, t2, n2, r4) {
    if (!e11.visible) return r4;
    e11 instanceof g2 && (!t2 || !e11.frustumCulled || t2.frustumIntersects(e11)) && (n2[r4++] = e11);
    let i2 = e11.children;
    for (let e12 = 0; e12 < i2.length; e12++) r4 = y2(i2[e12], t2, n2, r4);
    return r4;
  }
  var b2 = /* @__PURE__ */ new Uint8Array(4);
  var x = 1;
  var S = class e7 {
    id;
    gl;
    image;
    data = null;
    texture;
    width = 0;
    height = 0;
    target;
    type;
    format;
    internalFormat;
    minFilter;
    magFilter;
    wrapS;
    wrapT;
    generateMipmaps;
    premultiplyAlpha;
    flipY;
    unpackAlignment;
    anisotropy;
    compareFunc;
    level;
    store;
    state;
    needsUpdate;
    #e;
    static async fromURL(t2, n2, { signal: r4, ...i2 } = {}) {
      let a2 = await fetch(n2, { signal: r4 });
      if (!a2.ok) throw Error(`Texture.fromURL: ${n2} failed with ${a2.status} ${a2.statusText}`);
      return e7.fromBlob(t2, await a2.blob(), i2);
    }
    static async fromBlob(t2, n2, r4 = {}) {
      let { flipY: i2 = true, premultiplyAlpha: a2 = false } = r4, o3 = await createImageBitmap(n2, {
        imageOrientation: i2 ? "flipY" : "from-image",
        premultiplyAlpha: a2 ? "premultiply" : "none",
        colorSpaceConversion: "none"
      });
      return new e7(t2, {
        ...r4,
        image: o3
      });
    }
    constructor(e11, { image: t2, data: n2, target: r4 = e11.TEXTURE_2D, type: i2 = e11.UNSIGNED_BYTE, format: a2 = e11.RGBA, internalFormat: o3 = a2, wrapS: s3 = e11.CLAMP_TO_EDGE, wrapT: c4 = e11.CLAMP_TO_EDGE, generateMipmaps: l4 = true, minFilter: u4 = l4 ? e11.NEAREST_MIPMAP_LINEAR : e11.LINEAR, magFilter: d4 = e11.LINEAR, premultiplyAlpha: f3 = false, unpackAlignment: p3 = 4, flipY: m3 = r4 == e11.TEXTURE_2D, anisotropy: h3 = 0, compareFunc: g3 = null, level: _3 = 0, width: v3, height: y3 = v3 } = {}) {
      this.gl = e11, this.id = x++, t2 && (this.image = t2), n2 && (this.data = n2), this.target = r4, this.type = i2, this.format = a2, this.internalFormat = o3, this.minFilter = u4, this.magFilter = d4, this.wrapS = s3, this.wrapT = c4, this.generateMipmaps = l4, this.premultiplyAlpha = f3, this.unpackAlignment = p3, this.flipY = m3, this.anisotropy = Math.min(h3, this.gl.renderer.parameters.maxAnisotropy), this.compareFunc = g3, this.level = _3, v3 && (this.width = v3), y3 && (this.height = y3), this.texture = this.gl.createTexture(), this.store = { image: void 0 }, this.state = C(e11), this.needsUpdate = true, this.#e = e11.renderer.contextVersion, e11.renderer.track(this);
    }
    restoreContext() {
      this.#e !== this.gl.renderer.contextVersion && (this.#e = this.gl.renderer.contextVersion, this.texture = this.gl.createTexture(), this.store.image = void 0, this.state = C(this.gl), this.needsUpdate = true);
    }
    bind() {
      this.gl.renderer.state.textureUnits[this.gl.renderer.state.activeTextureUnit] !== this.id && (this.gl.bindTexture(this.target, this.texture), this.gl.renderer.state.textureUnits[this.gl.renderer.state.activeTextureUnit] = this.id);
    }
    #t() {
      let e11 = this.state;
      return this.minFilter !== e11.minFilter || this.magFilter !== e11.magFilter || this.wrapS !== e11.wrapS || this.wrapT !== e11.wrapT || this.anisotropy !== e11.anisotropy || this.compareFunc !== e11.compareFunc;
    }
    #n() {
      if (this.minFilter !== this.state.minFilter && (this.gl.texParameteri(this.target, this.gl.TEXTURE_MIN_FILTER, this.minFilter), this.state.minFilter = this.minFilter), this.magFilter !== this.state.magFilter && (this.gl.texParameteri(this.target, this.gl.TEXTURE_MAG_FILTER, this.magFilter), this.state.magFilter = this.magFilter), this.wrapS !== this.state.wrapS && (this.gl.texParameteri(this.target, this.gl.TEXTURE_WRAP_S, this.wrapS), this.state.wrapS = this.wrapS), this.wrapT !== this.state.wrapT && (this.gl.texParameteri(this.target, this.gl.TEXTURE_WRAP_T, this.wrapT), this.state.wrapT = this.wrapT), this.anisotropy !== this.state.anisotropy) {
        let e11 = this.gl.renderer.getExtension("EXT_texture_filter_anisotropic");
        e11 && this.gl.texParameterf(this.target, e11.TEXTURE_MAX_ANISOTROPY_EXT, Math.max(1, this.anisotropy)), this.state.anisotropy = this.anisotropy;
      }
      this.compareFunc !== this.state.compareFunc && (this.compareFunc === null ? this.gl.texParameteri(this.target, this.gl.TEXTURE_COMPARE_MODE, this.gl.NONE) : (this.state.compareFunc === null && this.gl.texParameteri(this.target, this.gl.TEXTURE_COMPARE_MODE, this.gl.COMPARE_REF_TO_TEXTURE), this.gl.texParameteri(this.target, this.gl.TEXTURE_COMPARE_FUNC, this.compareFunc)), this.state.compareFunc = this.compareFunc);
    }
    update(e11 = 0) {
      let t2 = !(this.image === this.store.image && !this.needsUpdate), n2 = this.#t();
      if ((t2 || n2 || this.gl.renderer.state.textureUnits[e11] !== this.id) && (this.gl.renderer.activeTexture = e11, this.bind()), n2 && this.#n(), t2) {
        if (this.needsUpdate = false, this.flipY !== this.gl.renderer.state.flipY && (this.gl.pixelStorei(this.gl.UNPACK_FLIP_Y_WEBGL, this.flipY), this.gl.renderer.state.flipY = this.flipY), this.premultiplyAlpha !== this.gl.renderer.state.premultiplyAlpha && (this.gl.pixelStorei(this.gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, this.premultiplyAlpha), this.gl.renderer.state.premultiplyAlpha = this.premultiplyAlpha), this.unpackAlignment !== this.gl.renderer.state.unpackAlignment && (this.gl.pixelStorei(this.gl.UNPACK_ALIGNMENT, this.unpackAlignment), this.gl.renderer.state.unpackAlignment = this.unpackAlignment), this.image || this.data) {
          let e12 = this.image;
          if (e12 && !Array.isArray(e12) && ("videoWidth" in e12 ? (this.width = e12.videoWidth, this.height = e12.videoHeight) : "naturalWidth" in e12 ? (this.width = e12.naturalWidth, this.height = e12.naturalHeight) : (this.width = e12.width, this.height = e12.height)), this.target === this.gl.TEXTURE_CUBE_MAP && Array.isArray(this.image)) for (let e13 = 0; e13 < 6; e13++) this.gl.texImage2D(this.gl.TEXTURE_CUBE_MAP_POSITIVE_X + e13, this.level, this.internalFormat, this.format, this.type, this.image[e13]);
          else ArrayBuffer.isView(this.data) ? this.gl.texImage2D(this.target, this.level, this.internalFormat, this.width, this.height, 0, this.format, this.type, this.data) : this.image && !Array.isArray(this.image) && this.gl.texImage2D(this.target, this.level, this.internalFormat, this.width, this.height, 0, this.format, this.type, this.image);
          this.generateMipmaps && this.gl.generateMipmap(this.target);
        } else if (this.target === this.gl.TEXTURE_CUBE_MAP) for (let e12 = 0; e12 < 6; e12++) this.gl.texImage2D(this.gl.TEXTURE_CUBE_MAP_POSITIVE_X + e12, 0, this.gl.RGBA, 1, 1, 0, this.gl.RGBA, this.gl.UNSIGNED_BYTE, b2);
        else this.width ? this.gl.texImage2D(this.target, this.level, this.internalFormat, this.width, this.height, 0, this.format, this.type, null) : this.gl.texImage2D(this.target, 0, this.gl.RGBA, 1, 1, 0, this.gl.RGBA, this.gl.UNSIGNED_BYTE, b2);
        this.store.image = this.image;
      }
    }
    remove() {
      let { textureUnits: e11 } = this.gl.renderer.state;
      for (let t2 = 0; t2 < e11.length; t2++) e11[t2] === this.id && (e11[t2] = -1);
      this.gl.deleteTexture(this.texture), this.gl.renderer.untrack(this);
    }
  };
  function C(e11) {
    return {
      minFilter: e11.NEAREST_MIPMAP_LINEAR,
      magFilter: e11.LINEAR,
      wrapS: e11.REPEAT,
      wrapT: e11.REPEAT,
      anisotropy: 0,
      compareFunc: null
    };
  }
  var w = class {
    name;
    value;
    kind;
    warned = false;
    constructor({ name: e11 = "uniform", value: t2 = [1, 1], kind: n2 = "float_vec2" } = {}) {
      this.name = e11, this.value = t2, this.kind = n2;
    }
    setUniform(e11, t2, n2, r4 = this.value) {
      let i2 = e11.renderer.state.uniformLocations.get(n2);
      if (k(r4)) {
        if (i2 === void 0 || !k(i2) || i2.length !== r4.length) e11.renderer.state.uniformLocations.set(n2, r4.slice(0));
        else {
          if (A(i2, r4)) return;
          j(i2, r4), e11.renderer.state.uniformLocations.set(n2, i2);
        }
      } else {
        if (i2 === r4) return;
        e11.renderer.state.uniformLocations.set(n2, r4);
      }
      let a2 = r4;
      switch (t2) {
        case 5126:
          return typeof a2 == "number" ? e11.uniform1f(n2, a2) : e11.uniform1fv(n2, a2);
        case 35664:
          return e11.uniform2fv(n2, a2);
        case 35665:
          return e11.uniform3fv(n2, a2);
        case 35666:
          return e11.uniform4fv(n2, a2);
        case 35670:
        case 5124:
        case 35678:
        case 35679:
        case 35680:
        case 35682:
        case 36289:
        case 36292:
        case 36293:
        case 36298:
        case 36299:
        case 36300:
        case 36303:
        case 36306:
        case 36307:
        case 36308:
        case 36311:
          return a2?.length ? e11.uniform1iv(n2, a2) : e11.uniform1i(n2, a2);
        case 35671:
        case 35667:
          return e11.uniform2iv(n2, a2);
        case 35672:
        case 35668:
          return e11.uniform3iv(n2, a2);
        case 35673:
        case 35669:
          return e11.uniform4iv(n2, a2);
        case 5125:
          return a2?.length ? e11.uniform1uiv(n2, a2) : e11.uniform1ui(n2, a2);
        case 36294:
          return e11.uniform2uiv(n2, a2);
        case 36295:
          return e11.uniform3uiv(n2, a2);
        case 36296:
          return e11.uniform4uiv(n2, a2);
        case 35674:
          return e11.uniformMatrix2fv(n2, false, a2);
        case 35675:
          return e11.uniformMatrix3fv(n2, false, a2);
        case 35676:
          return a2 === null ? void 0 : e11.uniformMatrix4fv(n2, false, a2);
        case 35685:
          return e11.uniformMatrix2x3fv(n2, false, a2);
        case 35686:
          return e11.uniformMatrix2x4fv(n2, false, a2);
        case 35687:
          return e11.uniformMatrix3x2fv(n2, false, a2);
        case 35688:
          return e11.uniformMatrix3x4fv(n2, false, a2);
        case 35689:
          return e11.uniformMatrix4x2fv(n2, false, a2);
        case 35690:
          return e11.uniformMatrix4x3fv(n2, false, a2);
      }
    }
    bind(e11, t2, n2) {
      if (this.value === void 0) {
        console.warn(`${this.name} uniform is missing a value`);
        return;
      }
      let r4 = T(this.value, n2);
      if (r4 === void 0) return this.warnOnce(`${this.name} has no value for ${n2.name}; give a struct uniform an object of member values, or an array of them for an array of structs`);
      let i2 = r4 instanceof S, a2 = Array.isArray(r4) && r4[0] instanceof S, o3 = D(e11.gl, n2.type), s3 = o3 !== void 0;
      if (i2 || a2) {
        if (!s3) return this.warnOnce(`${this.name} is a texture but the shader declares it as a non-sampler type; skipping`);
        if ((i2 ? [r4] : r4).some((e12) => e12.target !== o3)) return this.warnOnce(`${this.name} has a texture whose target doesn't match the shader's sampler type (e.g. a cube map on a sampler2D); skipping`);
        r4 === this.value && this.kind !== (i2 ? "texture" : "texture_array") && this.warnOnce(`${this.name} is a texture but has kind '${this.kind}'; binding it as a texture`);
      } else if (s3 && !O(r4)) return this.warnOnce(`${this.name} is a sampler in the shader but its value isn't a texture; skipping`);
      if (i2) {
        let i3 = r4, a3 = ++e11.textureUnit;
        return i3.update(a3), this.setUniform(e11.gl, n2.type, t2, a3);
      }
      if (a2) {
        let i3 = [];
        return r4.forEach((t3) => {
          let n3 = ++e11.textureUnit;
          t3 instanceof S && t3.update(n3), i3.push(n3);
        }), this.setUniform(e11.gl, n2.type, t2, i3);
      }
      this.setUniform(e11.gl, n2.type, t2, r4);
    }
    warnOnce(e11) {
      this.warned || (this.warned = true, console.warn(e11));
    }
  };
  function T(e11, t2) {
    let { isStruct: n2, isStructArray: r4, structIndex: i2, structProperty: a2 } = t2;
    if (!a2 || !n2 && !r4) return e11;
    let o3 = r4 ? Array.isArray(e11) ? e11[i2 ?? 0] : void 0 : e11;
    if (E(o3)) return o3[a2];
  }
  function E(e11) {
    return typeof e11 == "object" && !!e11 && !Array.isArray(e11) && !ArrayBuffer.isView(e11) && !(e11 instanceof S);
  }
  function D(e11, t2) {
    switch (t2) {
      case 35678:
      case 35682:
      case 36298:
      case 36306:
        return e11.TEXTURE_2D;
      case 35680:
      case 36293:
      case 36300:
      case 36308:
        return e11.TEXTURE_CUBE_MAP;
      case 35679:
      case 36299:
      case 36307:
        return e11.TEXTURE_3D;
      case 36289:
      case 36292:
      case 36303:
      case 36311:
        return e11.TEXTURE_2D_ARRAY;
    }
  }
  function O(e11) {
    return e11 === null || typeof e11 == "number" || Array.isArray(e11) && e11.every((e12) => typeof e12 == "number");
  }
  function k(e11) {
    return Array.isArray(e11) || e11 instanceof Float32Array;
  }
  function A(e11, t2) {
    if (e11.length !== t2.length) return false;
    for (let n2 = 0, r4 = e11.length; n2 < r4; n2++) if (e11[n2] !== t2[n2]) return false;
    return true;
  }
  function j(e11, t2) {
    for (let n2 = 0, r4 = e11.length; n2 < r4; n2++) e11[n2] = t2[n2];
  }
  var M = class extends g2 {
    geometry;
    mode;
    modelViewMatrix;
    normalMatrix;
    beforeRenderCallbacks;
    afterRenderCallbacks;
    #e = /* @__PURE__ */ new Float32Array(16);
    #t = /* @__PURE__ */ new Float32Array(16);
    #n = /* @__PURE__ */ new Float32Array(16);
    #r = /* @__PURE__ */ new Float32Array(9);
    #i = /* @__PURE__ */ new Float32Array(16);
    #a = /* @__PURE__ */ new Float32Array(3);
    #o = /* @__PURE__ */ new Float32Array(3);
    #s = { flipFaces: false };
    #c = {
      mode: 0,
      program: void 0
    };
    constructor(n2, { geometry: r4, program: i2, mode: a2 = n2.TRIANGLES, frustumCulled: o3 = true, renderOrder: s3 = 0 }) {
      super(n2, {
        frustumCulled: o3,
        renderOrder: s3
      }), n2.canvas || console.error("gl not passed as first argument to Mesh"), this.geometry = r4, this.program = i2, this.mode = a2, this.modelViewMatrix = new b(), this.normalMatrix = new d(), this.beforeRenderCallbacks = [], this.afterRenderCallbacks = [];
    }
    addBeforeRender(e11) {
      return this.beforeRenderCallbacks.push(e11), this;
    }
    removeBeforeRender(e11) {
      this.beforeRenderCallbacks = this.beforeRenderCallbacks.filter((t2) => t2 !== e11);
    }
    removeAllBeforeRender() {
      this.beforeRenderCallbacks = [];
    }
    addAfterRender(e11) {
      return this.afterRenderCallbacks.push(e11), this;
    }
    removeAfterRender(e11) {
      this.afterRenderCallbacks = this.afterRenderCallbacks.filter((t2) => t2 !== e11);
    }
    removeAllAfterRender() {
      this.afterRenderCallbacks = [];
    }
    draw({ camera: e11 }) {
      let t2 = this.beforeRenderCallbacks;
      if (t2.length) {
        let n3 = {
          mesh: this,
          camera: e11
        };
        for (let e12 = 0; e12 < t2.length; e12++) t2[e12]?.(n3);
      }
      let n2 = this.program.uniforms, r4 = this.worldMatrix, i2 = this.#o;
      if (i2[0] = r4.a41, i2[1] = r4.a42, i2[2] = r4.a43, e11) {
        n2.u_modelMatrix || Object.assign(n2, {
          u_modelMatrix: new w({
            name: "modelMatrix",
            value: void 0,
            kind: "mat4"
          }),
          u_viewMatrix: new w({
            name: "viewMatrix",
            value: void 0,
            kind: "mat4"
          }),
          u_modelViewMatrix: new w({
            name: "modelViewMatrix",
            value: void 0,
            kind: "mat4"
          }),
          u_normalMatrix: new w({
            name: "normalMatrix",
            value: void 0,
            kind: "mat3"
          }),
          u_projectionMatrix: new w({
            name: "projectionMatrix",
            value: void 0,
            kind: "mat4"
          }),
          u_cameraPosition: new w({
            name: "cameraPosition",
            value: void 0,
            kind: "float_vec3"
          }),
          u_objectPosition: new w({
            name: "objectPosition",
            value: void 0,
            kind: "float_vec3"
          })
        }), o2(this.modelViewMatrix, e11.viewMatrix, r4), u3(this.normalMatrix, this.modelViewMatrix);
        let t3 = this.#a;
        t3[0] = e11.worldPosition.x, t3[1] = e11.worldPosition.y, t3[2] = e11.worldPosition.z, n2.u_projectionMatrix.value = f2(e11.projectionMatrix, this.#i), n2.u_cameraPosition.value = t3, n2.u_objectPosition.value = i2, n2.u_viewMatrix.value = f2(e11.viewMatrix, this.#t), n2.u_modelMatrix.value = f2(r4, this.#e), n2.u_modelViewMatrix.value = f2(this.modelViewMatrix, this.#n), n2.u_normalMatrix.value = p2(this.normalMatrix, this.#r);
      } else n2.u_objectPosition || Object.assign(n2, { u_objectPosition: new w({
        name: "objectPosition",
        value: void 0,
        kind: "float_vec3"
      }) }), n2.u_objectPosition.value = i2;
      let a2 = !!(this.program.cullFace && c3(this.worldMatrix) < 0), s3 = this.#s;
      if (s3.flipFaces = a2, this.program.use(s3), this.program.linked) {
        let e12 = this.#c;
        e12.mode = this.mode, e12.program = this.program, this.geometry.draw(e12);
      }
      let l4 = this.afterRenderCallbacks;
      if (l4.length) {
        let t3 = {
          mesh: this,
          camera: e11
        };
        for (let e12 = 0; e12 < l4.length; e12++) l4[e12]?.(t3);
      }
    }
  };
  var N = 1;
  var P = class {
    id;
    gl;
    uniforms;
    transparent;
    depthTest;
    depthWrite;
    cullFace;
    frontFace;
    depthFunc;
    colourWrite;
    #e = null;
    set stencil(e11) {
      let t2 = this.gl;
      this.#e = e11 && {
        func: t2.ALWAYS,
        ref: 0,
        mask: 255,
        writeMask: 255,
        fail: t2.KEEP,
        zfail: t2.KEEP,
        zpass: t2.KEEP,
        ...e11
      };
    }
    get stencil() {
      return this.#e;
    }
    blendFunc;
    blendEquation;
    program;
    uniformLocations;
    attributeLocations;
    attributeOrder;
    textureUnit = -1;
    linked = false;
    #t;
    #n;
    transformFeedbackVaryings;
    transformFeedbackBufferMode;
    #r;
    constructor(e11, { vertex: t2, fragment: n2, uniforms: r4 = {}, transparent: i2 = false, cullFace: a2 = e11.BACK, frontFace: o3 = e11.CCW, depthTest: s3 = true, depthWrite: c4 = true, depthFunc: l4 = e11.LESS, stencil: u4 = null, colourWrite: d4 = true, transformFeedbackVaryings: f3 = [], transformFeedbackBufferMode: p3 = "separate" }) {
      e11.canvas || console.error("gl not passed as first argument to Program"), this.gl = e11, this.uniforms = r4, this.id = N++, t2 || console.warn("vertex shader not supplied"), n2 || console.warn("fragment shader not supplied"), this.transparent = i2, this.cullFace = a2, this.frontFace = o3, this.depthTest = s3, this.depthWrite = c4, this.depthFunc = l4, this.stencil = u4, this.colourWrite = d4, this.blendFunc = {
        src: 0,
        dst: 0
      }, this.blendEquation = {
        modeRGB: e11.FUNC_ADD,
        modeAlpha: e11.FUNC_ADD
      }, this.uniformLocations = /* @__PURE__ */ new Map(), this.attributeLocations = /* @__PURE__ */ new Map(), this.attributeOrder = "", this.transparent && !this.blendFunc?.src && (this.gl?.renderer?.premultipliedAlpha ? this.setBlendFunc(this.gl.ONE, this.gl.ONE_MINUS_SRC_ALPHA) : this.setBlendFunc(this.gl.SRC_ALPHA, this.gl.ONE_MINUS_SRC_ALPHA)), this.#t = t2, this.#n = n2, this.transformFeedbackVaryings = f3, this.transformFeedbackBufferMode = p3, this.#r = e11.renderer.contextVersion, this.#i(this.#o(t2, n2)), e11.renderer.track(this);
    }
    get vertex() {
      return this.#t;
    }
    get fragment() {
      return this.#n;
    }
    setShaders({ vertex: e11 = this.#t, fragment: t2 = this.#n }) {
      let n2 = this.#o(e11, t2);
      if (!n2.linked) return this.gl.deleteProgram(n2.program), false;
      let r4 = this.gl.renderer;
      return this.#a(), this.gl.deleteProgram(this.program), r4.currentProgram === this.id && (r4.currentProgram = -1), this.#t = e11, this.#n = t2, this.#i(n2), true;
    }
    #i(e11) {
      this.program = e11.program, this.linked = e11.linked, this.uniformLocations = e11.uniformLocations, this.attributeLocations = e11.attributeLocations, this.attributeOrder = e11.attributeOrder;
    }
    #a() {
      let e11 = this.gl.renderer.state.uniformLocations;
      this.uniformLocations.forEach((t2) => e11.delete(t2));
    }
    #o(e11, t2) {
      let n2 = this.gl, r4 = /* @__PURE__ */ new Map(), i2 = /* @__PURE__ */ new Map(), a2 = (e12) => ({
        program: e12,
        linked: false,
        uniformLocations: r4,
        attributeLocations: i2,
        attributeOrder: ""
      }), o3 = this.transformFeedbackVaryings, s3 = n2.createShader(n2.VERTEX_SHADER);
      s3 && (n2.shaderSource(s3, e11), n2.compileShader(s3), n2.getShaderInfoLog(s3) !== "" && console.warn(`${n2.getShaderInfoLog(s3)}
Vertex Shader
${F(e11)}`));
      let c4 = n2.createShader(n2.FRAGMENT_SHADER);
      c4 && (n2.shaderSource(c4, t2), n2.compileShader(c4), n2.getShaderInfoLog(c4) !== "" && console.warn(`${n2.getShaderInfoLog(c4)}
Fragment Shader
${F(t2)}`));
      let l4 = n2.createProgram();
      if (s3 && n2.attachShader(l4, s3), c4 && n2.attachShader(l4, c4), o3.length && n2.transformFeedbackVaryings(l4, o3, this.transformFeedbackBufferMode === "interleaved" ? n2.INTERLEAVED_ATTRIBS : n2.SEPARATE_ATTRIBS), n2.linkProgram(l4), n2.deleteShader(s3), n2.deleteShader(c4), !n2.getProgramParameter(l4, n2.LINK_STATUS)) return console.warn(n2.getProgramInfoLog(l4)), a2(l4);
      let u4 = n2.getProgramParameter(l4, n2.ACTIVE_UNIFORMS);
      for (let e12 = 0; e12 < u4; e12++) {
        let t3 = n2.getActiveUniform(l4, e12);
        r4.set(t3, n2.getUniformLocation(l4, t3.name));
        let i3 = t3.name.match(/(\w+)/g);
        i3?.length && (t3.uniformName = i3[0], i3.length === 3 ? (t3.isStructArray = true, t3.structIndex = Number(i3[1]), t3.structProperty = i3[2]) : i3.length === 2 && isNaN(Number(i3[1])) && (t3.isStruct = true, t3.structProperty = i3[1]));
      }
      let d4 = [], f3 = n2.getProgramParameter(l4, n2.ACTIVE_ATTRIBUTES);
      for (let e12 = 0; e12 < f3; e12++) {
        let t3 = n2.getActiveAttrib(l4, e12), r5 = n2.getAttribLocation(l4, t3.name);
        d4[r5] = t3.name, i2.set(t3, r5);
      }
      return {
        program: l4,
        linked: true,
        uniformLocations: r4,
        attributeLocations: i2,
        attributeOrder: d4.join("")
      };
    }
    restoreContext() {
      this.#r !== this.gl.renderer.contextVersion && (this.#r = this.gl.renderer.contextVersion, this.#i(this.#o(this.#t, this.#n)));
    }
    setBlendFunc(e11, t2, n2, r4) {
      this.blendFunc.src = e11, this.blendFunc.dst = t2, this.blendFunc.srcAlpha = n2, this.blendFunc.dstAlpha = r4, e11 && (this.transparent = true);
    }
    setBlendEquation(e11, t2) {
      this.blendEquation.modeRGB = e11, this.blendEquation.modeAlpha = t2;
    }
    applyState() {
      this.depthTest ? this.gl.renderer?.enable(this.gl.DEPTH_TEST) : this.gl.renderer?.disable(this.gl.DEPTH_TEST), this.cullFace ? this.gl.renderer?.enable(this.gl.CULL_FACE) : this.gl.renderer?.disable(this.gl.CULL_FACE), this.blendFunc?.src ? this.gl.renderer?.enable(this.gl.BLEND) : this.gl.renderer?.disable(this.gl.BLEND), this.cullFace && (this.gl.renderer.cullFace = this.cullFace), this.gl.renderer.frontFace = this.frontFace, this.gl.renderer.depthMask = this.depthWrite, this.gl.renderer.depthFunc = this.depthFunc, this.gl.renderer.colourWrite = this.colourWrite, this.gl.renderer.setStencil(this.#e), this.blendFunc?.src && this.gl.renderer.setBlendFunc(this.blendFunc.src, this.blendFunc.dst, this.blendFunc.srcAlpha, this.blendFunc.dstAlpha), this.gl.renderer.setBlendEquation(this.blendEquation?.modeRGB, this.blendEquation?.modeAlpha);
    }
    #s = (e11, t2) => {
      let n2 = t2.uniformName;
      if (!n2) return;
      let r4 = this.uniforms[n2];
      if (!r4) return ee(`Active uniform ${n2} has not been supplied`);
      r4.bind(this, e11, t2);
    };
    use({ flipFaces: e11 = false } = {}) {
      this.textureUnit = -1, this.linked ? (this.gl.renderer.currentProgram !== this.id && (this.gl.useProgram(this.program), this.gl.renderer.currentProgram = this.id), this.uniformLocations.forEach(this.#s), this.applyState(), e11 && (this.gl.renderer.frontFace = this.frontFace === this.gl.CCW ? this.gl.CW : this.gl.CCW)) : (this.gl.useProgram(null), this.gl.renderer.currentProgram = -1);
    }
    remove() {
      this.gl.renderer.currentProgram === this.id && (this.gl.renderer.currentProgram = -1), this.#a(), this.uniformLocations.clear(), this.gl.deleteProgram(this.program), this.gl.renderer.untrack(this);
    }
  };
  function F(e11) {
    let t2 = e11.split("\n");
    for (let e12 = 0; e12 < t2.length; e12++) t2[e12] = e12 + 1 + ": " + t2[e12];
    return t2.join("\n");
  }
  var I = 0;
  function ee(e11) {
    I > 100 || (console.warn(e11), I++, I > 100 && console.warn("More than 100 program warnings - stopping logs."));
  }
  var L = class extends m2 {
    near;
    far;
    fov;
    aspect;
    left;
    right;
    top;
    bottom;
    zoom;
    projectionMatrix;
    viewMatrix;
    projectionViewMatrix;
    worldPosition;
    type;
    #e = new b();
    frustum = {
      xNeg: {
        pos: new u(),
        constant: 0
      },
      xPos: {
        pos: new u(),
        constant: 0
      },
      yNeg: {
        pos: new u(),
        constant: 0
      },
      yPos: {
        pos: new u(),
        constant: 0
      },
      zNeg: {
        pos: new u(),
        constant: 0
      },
      zPos: {
        pos: new u(),
        constant: 0
      }
    };
    #t = Object.values(this.frustum);
    constructor({ near: e11 = 0.1, far: n2 = 100, fov: r4 = 45, aspect: a2 = 1, left: o3 = 0, right: s3 = 0, top: c4 = 0, bottom: l4 = 0, zoom: u4 = 1 } = {}) {
      super(), this.near = e11, this.far = n2, this.fov = r4, this.aspect = a2, this.left = o3, this.right = s3, this.top = c4, this.bottom = l4, this.zoom = u4, this.projectionMatrix = new b(), this.viewMatrix = new b(), this.projectionViewMatrix = new b(), this.worldPosition = new u(), this.type = o3 || s3 ? "orthographic" : "perspective", this.type === "orthographic" ? this.orthographic() : this.perspective();
    }
    perspective({ near: e11 = this.near, far: t2 = this.far, fov: n2 = this.fov, aspect: r4 = this.aspect } = {}) {
      return Object.assign(this, {
        near: e11,
        far: t2,
        fov: n2,
        aspect: r4
      }), this.type = "perspective", this.updateProjectionMatrix();
    }
    orthographic({ near: e11 = this.near, far: t2 = this.far, left: n2 = this.left, right: r4 = this.right, bottom: i2 = this.bottom, top: a2 = this.top, zoom: o3 = this.zoom } = {}) {
      return Object.assign(this, {
        near: e11,
        far: t2,
        left: n2,
        right: r4,
        bottom: i2,
        top: a2,
        zoom: o3
      }), this.type = "orthographic", this.updateProjectionMatrix();
    }
    updateProjectionMatrix() {
      let { near: e11, far: n2 } = this, r4 = this.type === "orthographic" ? b.ortho(this.left / this.zoom, this.right / this.zoom, this.bottom / this.zoom, this.top / this.zoom, e11, n2) : b.perspective(this.fov * Math.PI / 180, this.aspect, e11, n2);
      return this.projectionMatrix.resetToMat4(r4), o2(this.projectionViewMatrix, this.projectionMatrix, this.viewMatrix), this;
    }
    project(e11, t2 = e11) {
      return z(t2, this.projectionViewMatrix, e11);
    }
    unproject(e11, t2 = e11) {
      return s2(this.#e, this.projectionViewMatrix) ? z(t2, this.#e, e11) : t2;
    }
    updateMatrixWorld() {
      return super.updateMatrixWorld(), s2(this.viewMatrix, this.worldMatrix), this.worldPosition.x = this.worldMatrix.a41, this.worldPosition.y = this.worldMatrix.a42, this.worldPosition.z = this.worldMatrix.a43, o2(this.projectionViewMatrix, this.projectionMatrix, this.viewMatrix), this;
    }
    lookAt(e11) {
      return super.lookAt(e11, true), this;
    }
    updateFrustum() {
      let e11 = this.projectionViewMatrix, { xNeg: t2, xPos: n2, yPos: r4, yNeg: i2, zPos: a2, zNeg: o3 } = this.frustum;
      R(t2, e11.a14 - e11.a11, e11.a24 - e11.a21, e11.a34 - e11.a31, e11.a44 - e11.a41), R(n2, e11.a14 + e11.a11, e11.a24 + e11.a21, e11.a34 + e11.a31, e11.a44 + e11.a41), R(r4, e11.a14 + e11.a12, e11.a24 + e11.a22, e11.a34 + e11.a32, e11.a44 + e11.a42), R(i2, e11.a14 - e11.a12, e11.a24 - e11.a22, e11.a34 - e11.a32, e11.a44 - e11.a42), R(a2, e11.a14 - e11.a13, e11.a24 - e11.a23, e11.a34 - e11.a33, e11.a44 - e11.a43), R(o3, e11.a14 + e11.a13, e11.a24 + e11.a23, e11.a34 + e11.a33, e11.a44 + e11.a43);
    }
    frustumIntersects(e11, t2 = e11.worldMatrix) {
      if (e11 instanceof M) {
        let n2 = e11.geometry.attributes.position;
        if (!n2) return true;
        if (!e11.geometry.bounds || e11.geometry.bounds.radius === Infinity) {
          if (n2.external) return true;
          e11.geometry.computeBoundingSphere();
        }
        if (!e11.geometry.bounds) return true;
        let { x: r4, y: i2, z: a2 } = e11.geometry.bounds.center, o3 = t2, s3 = o3.a14 * r4 + o3.a24 * i2 + o3.a34 * a2 + o3.a44 || 1, c4 = (o3.a11 * r4 + o3.a21 * i2 + o3.a31 * a2 + o3.a41) / s3, l4 = (o3.a12 * r4 + o3.a22 * i2 + o3.a32 * a2 + o3.a42) / s3, u4 = (o3.a13 * r4 + o3.a23 * i2 + o3.a33 * a2 + o3.a43) / s3, d4 = o3.a11 * o3.a11 + o3.a12 * o3.a12 + o3.a13 * o3.a13, f3 = o3.a21 * o3.a21 + o3.a22 * o3.a22 + o3.a23 * o3.a23, p3 = o3.a31 * o3.a31 + o3.a32 * o3.a32 + o3.a33 * o3.a33, m3 = e11.geometry.bounds.radius * Math.sqrt(Math.max(d4, f3, p3)), h3 = this.#t;
        for (let e12 = 0; e12 < h3.length; e12++) {
          let t3 = h3[e12].pos;
          if (t3.x * c4 + t3.y * l4 + t3.z * u4 + h3[e12].constant < -m3) return false;
        }
        return true;
      }
      return true;
    }
    maxAxisScale(e11) {
      let t2 = e11.a11 * e11.a11 + e11.a12 * e11.a12 + e11.a13 * e11.a13, n2 = e11.a21 * e11.a21 + e11.a22 * e11.a22 + e11.a23 * e11.a23, r4 = e11.a31 * e11.a31 + e11.a32 * e11.a32 + e11.a33 * e11.a33;
      return Math.sqrt(Math.max(t2, n2, r4));
    }
    frustumIntersectsSphere(e11, t2) {
      return this.#n(e11.x, e11.y, e11.z, t2);
    }
    #n(e11, t2, n2, r4) {
      let { xNeg: i2, xPos: a2, yPos: o3, yNeg: s3, zPos: c4, zNeg: l4 } = this.frustum;
      return B(i2, e11, t2, n2) >= -r4 && B(a2, e11, t2, n2) >= -r4 && B(o3, e11, t2, n2) >= -r4 && B(s3, e11, t2, n2) >= -r4 && B(c4, e11, t2, n2) >= -r4 && B(l4, e11, t2, n2) >= -r4;
    }
  };
  function R(e11, t2, n2, r4, i2) {
    let a2 = 1 / Math.sqrt(t2 * t2 + n2 * n2 + r4 * r4);
    e11.pos.x = t2 * a2, e11.pos.y = n2 * a2, e11.pos.z = r4 * a2, e11.constant = i2 * a2;
  }
  function z(e11, t2, n2) {
    let r4 = n2.x, i2 = n2.y, a2 = n2.z, o3 = t2.a14 * r4 + t2.a24 * i2 + t2.a34 * a2 + t2.a44;
    return e11.x = (t2.a11 * r4 + t2.a21 * i2 + t2.a31 * a2 + t2.a41) / o3, e11.y = (t2.a12 * r4 + t2.a22 * i2 + t2.a32 * a2 + t2.a42) / o3, e11.z = (t2.a13 * r4 + t2.a23 * i2 + t2.a33 * a2 + t2.a43) / o3, e11;
  }
  function B(e11, t2, n2, r4) {
    let i2 = e11.pos;
    return i2.x * t2 + i2.y * n2 + i2.z * r4 + e11.constant;
  }
  var V = class {
    size = 1;
    stride = 0;
    offset = 0;
    count;
    divisor = 0;
    instanced;
    data;
    buffer = null;
    external = false;
    type;
    target = 34962;
    normalized;
    needsUpdate = false;
    constructor({ size: e11 = 1, stride: t2 = 0, offset: n2 = 0, instanced: r4 = 0, count: i2, type: a2, normalized: o3 = false, data: s3, buffer: c4 = null, external: l4 = false }) {
      this.size = e11, this.stride = t2, this.offset = n2, this.instanced = r4, this.data = s3, this.type = a2 || (this.data.constructor === Float32Array ? 5126 : this.data.constructor === Uint16Array ? 5123 : 5125), this.normalized = o3, this.buffer = c4, this.external = l4, this.count = i2 || (t2 ? s3.byteLength / t2 : s3.length / e11), this.divisor = r4 || 0;
    }
    updateAttribute(e11) {
      this.buffer && !this.external && (e11.renderer.state.boundBuffer !== this.buffer && (e11.bindBuffer(this.target, this.buffer), e11.renderer.state.boundBuffer = this.buffer), e11.bufferData(this.target, this.data, e11.STATIC_DRAW), this.needsUpdate = false);
    }
  };
  var H = function(e11) {
    let t2 = e11.data.BYTES_PER_ELEMENT;
    return {
      offset: (e11.offset || 0) / t2,
      stride: (e11.stride || 0) / t2 || e11.size
    };
  };
  var U = function(e11) {
    let t2 = (e11.offset || 0) / e11.data.BYTES_PER_ELEMENT;
    return e11.data.subarray(t2, t2 + e11.count);
  };
  var W = function(e11, t2) {
    return t2 <= 65536 ? new Uint16Array(e11) : new Uint32Array(e11);
  };
  var G = 1;
  var K = false;
  var re = false;
  var ie = false;
  var ae = new d();
  var oe = function(e11, t2 = 0, n2 = 3) {
    return new u(e11[t2], n2 > 1 ? e11[t2 + 1] : 0, n2 > 2 ? e11[t2 + 2] : 0);
  };
  var se = false;
  var ce = function(e11) {
    se || (se = true, console.warn(`External attribute ${e11} can't be copied, so it's left out`));
  };
  var le = function(e11, t2) {
    return new e11.constructor(t2);
  };
  var ue = function(e11, t2, n2, r4, i2) {
    let { offset: a2, stride: o3 } = H(e11), s3 = e11.size, c4 = e11.data;
    for (let e12 = 0; e12 < r4; e12++) {
      let r5 = a2 + (i2 ? i2[e12] : e12) * o3, l4 = (n2 + e12) * s3;
      for (let e13 = 0; e13 < s3; e13++) t2[l4 + e13] = c4[r5 + e13];
    }
  };
  var de = function(e11, t2) {
    return new V({
      size: e11.size,
      data: t2,
      type: e11.type,
      normalized: e11.normalized,
      instanced: e11.divisor
    });
  };
  var fe = function(e11, t2, n2) {
    let r4 = le(e11.data, t2 * e11.size);
    return ue(e11, r4, 0, t2, n2), de(e11, r4);
  };
  var pe = /* @__PURE__ */ new WeakMap();
  var q = class e8 {
    id;
    gl;
    attributes;
    VAOs;
    #e;
    #t = {};
    #n = {};
    #r = {};
    drawRange;
    instancedCount;
    isInstanced = false;
    bounds;
    constructor(e11, t2 = {}) {
      e11.canvas || console.error("gl not passed as first argument to Geometry"), this.gl = e11, this.attributes = t2, this.id = G++, this.VAOs = {}, this.gl.renderer.bindVertexArray(null), this.drawRange = {
        start: 0,
        count: 0
      }, this.instancedCount = 0;
      for (let e12 in t2) this.addAttribute(e12, t2[e12]);
      this.#e = e11.renderer.contextVersion, e11.renderer.track(this);
    }
    restoreContext() {
      let e11 = this.gl.renderer.contextVersion;
      if (this.#e !== e11) {
        this.#e = e11, this.VAOs = {}, this.#n = {}, this.#r = {};
        for (let t2 in this.attributes) {
          let n2 = this.attributes[t2];
          n2.external || pe.get(n2) !== e11 && (pe.set(n2, e11), n2.buffer = this.gl.createBuffer(), n2.updateAttribute(this.gl));
        }
      }
    }
    addAttribute(e11, t2) {
      if (e11 !== "index" && this.attributes[e11] !== t2 && this.#l(), this.attributes[e11] = t2, t2.target = e11 === "index" ? this.gl.ELEMENT_ARRAY_BUFFER : this.gl.ARRAY_BUFFER, t2.count = t2.count || (t2.stride ? t2.data.byteLength / t2.stride : t2.data.length / t2.size), t2.needsUpdate = false, !t2.buffer && !t2.external && (t2.buffer = this.gl.createBuffer(), t2.updateAttribute(this.gl)), t2.divisor) {
        if (this.isInstanced = true, this.instancedCount && this.instancedCount !== t2.count * t2.divisor) {
          console.warn("geometry has multiple instanced buffers of different length"), this.instancedCount = Math.min(this.instancedCount, t2.count * t2.divisor);
          return;
        }
        this.instancedCount = t2.count * t2.divisor;
      } else e11 === "index" ? this.drawRange.count = t2.count : this.attributes.index || (this.drawRange.count = Math.max(this.drawRange.count, t2.count));
    }
    setIndex(e11) {
      let t2 = ArrayBuffer.isView(e11) ? new V({ data: e11 }) : e11;
      this.gl.renderer.bindVertexArray(null), this.addAttribute("index", t2), this.drawRange.start = 0;
    }
    setDrawRange(e11, t2) {
      this.drawRange.start = e11, this.drawRange.count = t2;
    }
    setInstancedCount(e11) {
      this.instancedCount = e11;
    }
    createVAO(e11) {
      this.VAOs[e11.attributeOrder] = this.gl.createVertexArray(), this.gl.renderer.bindVertexArray(this.VAOs[e11.attributeOrder]), this.bindAttributes(e11);
    }
    bindAttributes(e11) {
      let t2 = [];
      if (e11.attributeLocations.forEach((e12, { name: n2, type: r4 }) => {
        if (!this.attributes[n2]) {
          console.warn(`active attribute ${n2} not being supplied`);
          return;
        }
        let i2 = this.attributes[n2];
        this.#i(i2, e12, r4), t2.push({
          attr: i2,
          location: e12,
          type: r4,
          buffer: i2.buffer
        });
      }), this.#n[e11.attributeOrder] = t2, this.attributes.index) {
        let { buffer: t3 } = this.attributes.index;
        this.gl.bindBuffer(this.gl.ELEMENT_ARRAY_BUFFER, t3), this.#r[e11.attributeOrder] = t3;
      }
    }
    #i(e11, t2, n2) {
      this.gl.bindBuffer(e11.target, e11.buffer), this.gl.renderer.state.boundBuffer = e11.buffer;
      let r4 = 1;
      n2 === 35674 && (r4 = 2), n2 === 35675 && (r4 = 3), n2 === 35676 && (r4 = 4);
      let i2 = e11.size / r4, a2 = r4 === 1 ? 0 : r4 * r4 * 4, o3 = r4 === 1 ? 0 : r4 * 4;
      for (let n3 = 0; n3 < r4; n3++) this.gl.vertexAttribPointer(t2 + n3, i2, e11.type, e11.normalized, e11.stride + a2, e11.offset + n3 * o3), this.gl.enableVertexAttribArray(t2 + n3), this.gl.vertexAttribDivisor(t2 + n3, e11.divisor);
    }
    #a = (e11, { name: t2 }) => {
      let n2 = this.attributes[t2];
      n2 && n2.needsUpdate && n2.updateAttribute(this.gl);
    };
    draw({ program: e11, mode: t2 = this.gl.TRIANGLES }) {
      let n2 = e11.attributeOrder, r4 = this.#t[n2] ??= `${this.id}_${n2}`;
      this.gl.renderer.currentGeometry !== r4 && (this.VAOs[n2] || this.createVAO(e11), this.gl.renderer.bindVertexArray(this.VAOs[n2], r4));
      let i2 = this.#n[n2];
      for (let e12 = 0; e12 < i2.length; e12++) {
        let t3 = i2[e12];
        t3.attr.buffer !== t3.buffer && (this.#i(t3.attr, t3.location, t3.type), t3.buffer = t3.attr.buffer);
      }
      let a2 = this.attributes.index;
      a2 && a2.buffer !== this.#r[n2] && (this.gl.bindBuffer(this.gl.ELEMENT_ARRAY_BUFFER, a2.buffer), this.#r[n2] = a2.buffer), e11?.attributeLocations.forEach(this.#a);
      let o3 = a2 ? a2.offset + this.drawRange.start * a2.data.BYTES_PER_ELEMENT : 0;
      this.isInstanced ? a2 ? this.gl.drawElementsInstanced(t2, this.drawRange.count, a2.type, o3, this.instancedCount) : this.gl.drawArraysInstanced(t2, this.drawRange.start, this.drawRange.count, this.instancedCount) : a2 ? this.gl.drawElements(t2, this.drawRange.count, a2.type, o3) : this.gl.drawArrays(t2, this.drawRange.start, this.drawRange.count);
    }
    getPosition() {
      let e11 = this.attributes.position;
      if (e11?.data && !e11.external) return e11;
      K || (K = true, console.warn("No position data to compute bounds from (external positions must be given bounds explicitly)"));
    }
    computeBoundingBox(e11) {
      if (e11 ||= this.getPosition(), !e11) return;
      let t2 = e11.data, { offset: n2, stride: r4 } = H(e11), a2 = this.bounds ??= {
        min: new u(),
        max: new u(),
        center: new u(),
        scale: new u(),
        radius: Infinity
      }, o3 = a2.min, s3 = a2.max, c4 = a2.center, l4 = a2.scale;
      o3.reset(Infinity, Infinity, Infinity), s3.reset(-Infinity, -Infinity, -Infinity);
      let u4 = e11.size;
      for (let e12 = n2, i2 = t2.length; e12 < i2; e12 += r4) {
        let n3 = t2[e12], r5 = u4 > 1 ? t2[e12 + 1] : 0, i3 = u4 > 2 ? t2[e12 + 2] : 0;
        o3.x = Math.min(n3, o3.x), o3.y = Math.min(r5, o3.y), o3.z = Math.min(i3, o3.z), s3.x = Math.max(n3, s3.x), s3.y = Math.max(r5, s3.y), s3.z = Math.max(i3, s3.z);
      }
      return l4.resetToVector(s3.subtractNew(o3)), c4.resetToVector(o3.addNew(s3).scale(0.5)), a2;
    }
    computeBoundingSphere(e11) {
      if (e11 ||= this.getPosition(), !e11) return;
      let t2 = e11.data, { offset: n2, stride: r4 } = H(e11), i2 = this.bounds ?? this.computeBoundingBox(e11);
      if (!i2) return;
      let a2 = 0;
      for (let o3 = n2, s3 = t2.length; o3 < s3; o3 += r4) {
        let n3 = oe(t2, o3, e11.size);
        a2 = Math.max(a2, i2.center.subtractNew(n3).lengthSquared);
      }
      i2.radius = Math.sqrt(a2);
    }
    computeVertexNormals() {
      let e11 = this.attributes.position;
      if (!e11?.data || e11.external) {
        if (re) return;
        re = true, console.warn("No position data to compute normals from (external positions can't be read back)");
        return;
      }
      let t2 = e11.data, { offset: n2, stride: r4 } = H(e11), i2 = e11.size, a2 = e11.count, o3 = this.attributes.normal, s3 = o3 && !o3.external && o3.size === 3 && !o3.stride && !o3.offset && o3.data instanceof Float32Array && o3.data.length === a2 * 3, c4 = s3 ? o3.data.fill(0) : new Float32Array(a2 * 3), l4 = this.attributes.index, u4 = l4?.data, d4 = l4 ? (l4.offset || 0) / l4.data.BYTES_PER_ELEMENT : 0, f3 = l4 ? l4.count : a2;
      for (let e12 = 0; e12 + 2 < f3; e12 += 3) {
        let a3 = u4 ? u4[d4 + e12] : e12, o4 = u4 ? u4[d4 + e12 + 1] : e12 + 1, s4 = u4 ? u4[d4 + e12 + 2] : e12 + 2, l5 = n2 + a3 * r4, f4 = n2 + o4 * r4, p3 = n2 + s4 * r4, m3 = t2[l5], h3 = i2 > 1 ? t2[l5 + 1] : 0, g3 = i2 > 2 ? t2[l5 + 2] : 0, _3 = t2[f4] - m3, v3 = (i2 > 1 ? t2[f4 + 1] : 0) - h3, y3 = (i2 > 2 ? t2[f4 + 2] : 0) - g3, b3 = t2[p3] - m3, x2 = (i2 > 1 ? t2[p3 + 1] : 0) - h3, S2 = (i2 > 2 ? t2[p3 + 2] : 0) - g3, C2 = v3 * S2 - y3 * x2, w2 = y3 * b3 - _3 * S2, T2 = _3 * x2 - v3 * b3;
        c4[a3 * 3] += C2, c4[a3 * 3 + 1] += w2, c4[a3 * 3 + 2] += T2, c4[o4 * 3] += C2, c4[o4 * 3 + 1] += w2, c4[o4 * 3 + 2] += T2, c4[s4 * 3] += C2, c4[s4 * 3 + 1] += w2, c4[s4 * 3 + 2] += T2;
      }
      for (let e12 = 0; e12 < c4.length; e12 += 3) {
        let t3 = Math.hypot(c4[e12], c4[e12 + 1], c4[e12 + 2]);
        t3 && (c4[e12] /= t3, c4[e12 + 1] /= t3, c4[e12 + 2] /= t3);
      }
      s3 ? o3.needsUpdate = true : this.addAttribute("normal", new V({
        size: 3,
        data: c4
      }));
    }
    applyMatrix(e11) {
      let t2 = this.attributes.position;
      if (!t2?.data || t2.external) {
        if (ie) return;
        ie = true, console.warn("No position data to transform (external positions can't be read back)");
        return;
      }
      let { a11: n2, a12: r4, a13: i2, a21: a2, a22: o3, a23: s3, a31: l4, a32: d4, a33: f3, a41: p3, a42: m3, a43: h3 } = e11, g3 = t2.data, _3 = H(t2), v3 = t2.size;
      for (let e12 = _3.offset; e12 < g3.length; e12 += _3.stride) {
        let t3 = g3[e12], c4 = v3 > 1 ? g3[e12 + 1] : 0, u4 = v3 > 2 ? g3[e12 + 2] : 0;
        g3[e12] = n2 * t3 + a2 * c4 + l4 * u4 + p3, v3 > 1 && (g3[e12 + 1] = r4 * t3 + o3 * c4 + d4 * u4 + m3), v3 > 2 && (g3[e12 + 2] = i2 * t3 + s3 * c4 + f3 * u4 + h3);
      }
      t2.needsUpdate = true;
      let y3 = this.attributes.normal;
      if (y3?.data && !y3.external && y3.size === 3 && u3(ae, e11)) {
        let e12 = ae, t3 = y3.data, { offset: n3, stride: r5 } = H(y3);
        for (let i3 = n3, a3 = t3.length; i3 < a3; i3 += r5) {
          let n4 = t3[i3], r6 = t3[i3 + 1], a4 = t3[i3 + 2], o4 = e12.a11 * n4 + e12.a21 * r6 + e12.a31 * a4, s4 = e12.a12 * n4 + e12.a22 * r6 + e12.a32 * a4, c4 = e12.a13 * n4 + e12.a23 * r6 + e12.a33 * a4, l5 = Math.hypot(o4, s4, c4) || 1;
          t3[i3] = o4 / l5, t3[i3 + 1] = s4 / l5, t3[i3 + 2] = c4 / l5;
        }
        y3.needsUpdate = true;
      }
      c3(e11) < 0 && this.#c(), this.bounds && (this.computeBoundingBox(), this.computeBoundingSphere());
    }
    toNonIndexed() {
      let t2 = this.attributes.index, n2 = t2 && U(t2), r4 = {};
      this.#s(r4);
      for (let [e11, t3] of this.#o()) r4[e11] = n2 ? fe(t3, n2.length, n2) : fe(t3, t3.count);
      return new e8(this.gl, r4);
    }
    mergeVertices(t2 = 1e-4) {
      let n2 = this.#o().filter(([e11]) => e11 !== "normal"), r4 = t2 > 0 ? 1 / t2 : 0, i2 = n2.map(([, e11]) => H(e11)), a2 = this.attributes.index, o3 = a2 ? U(a2) : Array.from({ length: this.attributes.position?.count ?? 0 }, (e11, t3) => t3), s3 = /* @__PURE__ */ new Map(), c4 = /* @__PURE__ */ new Map(), l4 = [], u4 = [];
      for (let e11 = 0; e11 < o3.length; e11++) {
        let t3 = o3[e11], a3 = s3.get(t3);
        if (a3 === void 0) {
          let e12 = "";
          for (let a4 = 0; a4 < n2.length; a4++) {
            let o4 = n2[a4][1], s4 = i2[a4].offset + t3 * i2[a4].stride;
            for (let t4 = 0; t4 < o4.size; t4++) {
              let n3 = o4.data[s4 + t4];
              e12 += (r4 ? Math.round(n3 * r4) : n3) + ",";
            }
          }
          a3 = c4.get(e12), a3 === void 0 && (a3 = l4.length, c4.set(e12, a3), l4.push(t3)), s3.set(t3, a3);
        }
        u4.push(a3);
      }
      let d4 = {};
      this.#s(d4);
      for (let [e11, t3] of n2) d4[e11] = fe(t3, l4.length, l4);
      d4.index = new V({ data: W(u4, l4.length) });
      let f3 = new e8(this.gl, d4);
      return this.attributes.normal && f3.computeVertexNormals(), f3;
    }
    #o() {
      let e11 = [];
      for (let t2 in this.attributes) {
        let n2 = this.attributes[t2];
        t2 === "index" || n2.divisor || (n2.external ? ce(t2) : e11.push([t2, n2]));
      }
      return e11;
    }
    #s(e11) {
      for (let t2 in this.attributes) {
        let n2 = this.attributes[t2];
        t2 !== "index" && n2.divisor && (n2.external ? ce(t2) : e11[t2] = fe(n2, n2.count));
      }
    }
    #c() {
      let e11 = this.attributes.index;
      if (e11) {
        if (e11.external) {
          console.warn("Can't reverse the winding of an external index");
          return;
        }
        let t3 = e11.data, n2 = (e11.offset || 0) / t3.BYTES_PER_ELEMENT;
        for (let r4 = n2; r4 + 2 < n2 + e11.count; r4 += 3) {
          let e12 = t3[r4 + 1];
          t3[r4 + 1] = t3[r4 + 2], t3[r4 + 2] = e12;
        }
        e11.needsUpdate = true;
        return;
      }
      let t2 = /* @__PURE__ */ new Set();
      for (let e12 in this.attributes) {
        let n2 = this.attributes[e12];
        if (n2.divisor || n2.external || t2.has(n2)) continue;
        t2.add(n2);
        let r4 = n2.data, { offset: i2, stride: a2 } = H(n2);
        for (let e13 = 0; e13 + 2 < n2.count; e13 += 3) {
          let t3 = i2 + (e13 + 1) * a2, o3 = i2 + (e13 + 2) * a2;
          for (let e14 = 0; e14 < n2.size; e14++) {
            let n3 = r4[t3 + e14];
            r4[t3 + e14] = r4[o3 + e14], r4[o3 + e14] = n3;
          }
        }
        n2.needsUpdate = true;
      }
    }
    #l() {
      for (let e11 in this.VAOs) this.gl.deleteVertexArray(this.VAOs[e11]), delete this.VAOs[e11];
      this.#n = {}, this.#r = {}, this.gl.renderer.bindVertexArray(null);
    }
    remove() {
      this.#l();
      for (let e11 in this.attributes) {
        let t2 = this.attributes[e11];
        t2.external || this.gl.deleteBuffer(t2.buffer), delete this.attributes[e11];
      }
      this.gl.renderer.untrack(this);
    }
  };
  var ge = class e9 extends L {
    element;
    enabled;
    target;
    zoomStyle;
    minDistance;
    maxDistance;
    enableRotate;
    autoRotate;
    enableZoom;
    enablePan;
    ease;
    inertia;
    rotateSpeed;
    autoRotateSpeed;
    zoomSpeed;
    panSpeed;
    minPolarAngle;
    maxPolarAngle;
    minAzimuthAngle;
    maxAzimuthAngle;
    sphericalDelta;
    sphericalTarget;
    spherical;
    panDelta;
    offset = new u();
    rotateStart;
    panStart;
    dollyStart;
    state;
    mouseButtons;
    static STATE_NONE = 0;
    static STATE_ROTATE = 1;
    static STATE_DOLLY = 2;
    static STATE_PAN = 4;
    static STATE_DOLLY_PAN = 8;
    constructor({ element: t2 = document.body, enabled: n2 = true, target: a2 = new u(0, 0, 0), ease: o3 = 0.25, inertia: s3 = 0.5, enableRotate: c4 = true, rotateSpeed: l4 = 0.5, autoRotate: u4 = false, autoRotateSpeed: d4 = 1, enableZoom: f3 = true, zoomSpeed: p3 = 1, zoomStyle: m3 = "dolly", enablePan: h3 = true, panSpeed: g3 = 0.5, minPolarAngle: _3 = 0, maxPolarAngle: v3 = Math.PI, minAzimuthAngle: y3 = -Infinity, maxAzimuthAngle: b3 = Infinity, minDistance: x2 = 0, maxDistance: S2 = Infinity } = {}, C2 = {}) {
      super(C2), this.element = t2, this.enabled = n2, this.target = a2, this.zoomStyle = m3, this.ease = o3 || 1, this.inertia = s3 || 0, this.enableRotate = c4, this.rotateSpeed = l4, this.autoRotate = u4, this.autoRotateSpeed = d4, this.enableZoom = f3, this.zoomSpeed = p3, this.enablePan = h3, this.panSpeed = g3, this.minPolarAngle = _3, this.maxPolarAngle = v3, this.minAzimuthAngle = y3, this.maxAzimuthAngle = b3, this.minDistance = x2, this.maxDistance = S2, this.sphericalDelta = new u(1, 0, 0), this.sphericalTarget = new u(1, 0, 0), this.spherical = new u(1, 0, 0), this.panDelta = new u(), this.setPosition(this.position.x, this.position.y, this.position.z), this.rotateStart = new l(), this.panStart = new l(), this.dollyStart = new l(), this.state = e9.STATE_NONE, this.mouseButtons = {
        ORBIT: 0,
        ZOOM: 1,
        PAN: 2
      }, this.onContextMenu = this.onContextMenu.bind(this), this.onMouseDown = this.onMouseDown.bind(this), this.onMouseWheel = this.onMouseWheel.bind(this), this.onTouchStart = this.onTouchStart.bind(this), this.onTouchEnd = this.onTouchEnd.bind(this), this.onTouchMove = this.onTouchMove.bind(this), this.onMouseMove = this.onMouseMove.bind(this), this.onMouseUp = this.onMouseUp.bind(this), this.addHandlers();
    }
    setPosition(e11, t2, n2) {
      this.position.reset(e11, t2, n2), this.offset = this.position.subtractNew(this.target), this.spherical.radius = this.sphericalTarget.radius = this.offset.length, this.spherical.theta = this.sphericalTarget.theta = Math.atan2(this.offset.x, this.offset.z), this.spherical.phi = this.sphericalTarget.phi = Math.acos(Math.min(Math.max(this.offset.y / this.sphericalTarget.radius, -1), 1));
    }
    update() {
      this.autoRotate && this.handleAutoRotate(), this.sphericalTarget.radius *= this.sphericalDelta.radius, this.sphericalTarget.theta += this.sphericalDelta.theta, this.sphericalTarget.phi += this.sphericalDelta.phi, this.sphericalTarget.theta = Math.max(this.minAzimuthAngle, Math.min(this.maxAzimuthAngle, this.sphericalTarget.theta)), this.sphericalTarget.phi = Math.max(this.minPolarAngle, Math.min(this.maxPolarAngle, this.sphericalTarget.phi)), this.sphericalTarget.radius = Math.max(this.minDistance, Math.min(this.maxDistance, this.sphericalTarget.radius)), this.spherical.phi += (this.sphericalTarget.phi - this.spherical.phi) * this.ease, this.spherical.theta += (this.sphericalTarget.theta - this.spherical.theta) * this.ease, this.spherical.radius += (this.sphericalTarget.radius - this.spherical.radius) * this.ease, this.target.add(this.panDelta);
      let e11 = this.spherical.radius * Math.sin(Math.max(1e-6, this.spherical.phi));
      this.offset.x = e11 * Math.sin(this.spherical.theta), this.offset.y = this.spherical.radius * Math.cos(this.spherical.phi), this.offset.z = e11 * Math.cos(this.spherical.theta), this.position.resetToVector(this.target.addNew(this.offset)), this.lookAt(this.target), this.sphericalDelta.theta *= this.inertia, this.sphericalDelta.phi *= this.inertia, this.panDelta.scale(this.inertia), this.sphericalDelta.radius = 1;
    }
    forcePosition() {
      this.offset = this.position.subtractNew(this.target), this.spherical.radius = this.sphericalTarget.radius = this.offset.length, this.spherical.theta = this.sphericalTarget.theta = Math.atan2(this.offset.x, this.offset.z), this.spherical.phi = this.sphericalTarget.phi = Math.acos(Math.min(Math.max(this.offset.y / this.sphericalTarget.radius, -1), 1)), this.lookAt(this.target);
    }
    getZoomScale() {
      return 0.95 ** this.zoomSpeed;
    }
    panLeft(e11, t2) {
      let n2 = new u(t2[0], t2[1], t2[2]);
      n2.scale(-e11), this.panDelta.add(n2);
    }
    panUp(e11, t2) {
      let n2 = new u(t2[4], t2[5], t2[6]);
      n2.scale(e11), this.panDelta.add(n2);
    }
    pan(e11, t2) {
      let n2 = this.element, r4 = this.position.subtractNew(this.target).length;
      r4 *= Math.tan((this.fov || 45) / 2 * Math.PI / 180), this.panLeft(2 * e11 * r4 / n2.clientHeight, this.matrix.array), this.panUp(2 * t2 * r4 / n2.clientHeight, this.matrix.array);
    }
    dolly(e11) {
      this.zoomStyle === "dolly" ? this.sphericalDelta.radius /= e11 : (this.fov /= e11, this.updateProjectionMatrix());
    }
    handleAutoRotate() {
      let e11 = 2 * Math.PI / 60 / 60 * this.autoRotateSpeed;
      this.sphericalDelta.theta -= e11;
    }
    handleMoveRotate(e11, t2) {
      let n2 = new l(e11, t2), i2 = n2.subtractNew(this.rotateStart).scale(this.rotateSpeed), a2 = this.element;
      this.sphericalDelta.theta -= 2 * Math.PI * i2.x / a2.clientHeight, this.sphericalDelta.phi -= 2 * Math.PI * i2.y / a2.clientHeight, this.rotateStart.resetToVector(n2);
    }
    handleMouseMoveDolly(e11) {
      let t2 = new l(e11.clientX, e11.clientY), n2 = t2.subtractNew(this.dollyStart);
      n2.y > 0 ? this.dolly(this.getZoomScale()) : n2.y < 0 && this.dolly(1 / this.getZoomScale()), this.dollyStart.resetToVector(t2);
    }
    handleMovePan(e11, t2) {
      let n2 = new l(e11, t2), i2 = n2.subtractNew(this.panStart).scale(this.panSpeed);
      this.pan(i2.x, i2.y), this.panStart.resetToVector(n2);
    }
    handleTouchStartDollyPan(e11) {
      if (this.enableZoom) {
        let t2 = new l(e11.touches[0].pageX - e11.touches[1].pageX, e11.touches[0].pageY - e11.touches[1].pageY).length;
        this.dollyStart.reset(0, t2);
      }
      this.enablePan && this.panStart.reset(0.5 * (e11.touches[0].pageX + e11.touches[1].pageX), 0.5 * (e11.touches[0].pageY + e11.touches[1].pageY));
    }
    handleTouchMoveDollyPan(e11) {
      if (this.enableZoom) {
        let t2 = new l(e11.touches[0].pageX - e11.touches[1].pageX, e11.touches[0].pageY - e11.touches[1].pageY), n2 = new l(0, t2.length), i2 = new l(0, (n2.y / this.dollyStart.y) ** +this.zoomSpeed);
        this.dolly(i2.y), this.dollyStart.resetToVector(n2);
      }
      if (this.enablePan) {
        let t2 = 0.5 * (e11.touches[0].pageX + e11.touches[1].pageX), n2 = 0.5 * (e11.touches[0].pageY + e11.touches[1].pageY);
        this.handleMovePan(t2, n2);
      }
    }
    onMouseDown(t2) {
      if (this.enabled) {
        switch (t2.button) {
          case this.mouseButtons.ORBIT:
            if (this.enableRotate === false) return;
            this.rotateStart.reset(t2.clientX, t2.clientY), this.state = e9.STATE_ROTATE;
            break;
          case this.mouseButtons.ZOOM:
            if (this.enableZoom === false) return;
            this.dollyStart.reset(t2.clientX, t2.clientY), this.state = e9.STATE_DOLLY;
            break;
          case this.mouseButtons.PAN:
            if (this.enablePan === false) return;
            this.panStart.reset(t2.clientX, t2.clientY), this.state = e9.STATE_PAN;
        }
        this.state !== e9.STATE_NONE && (window.addEventListener("mousemove", this.onMouseMove, false), window.addEventListener("mouseup", this.onMouseUp, false));
      }
    }
    onMouseMove(t2) {
      if (this.enabled) switch (this.state) {
        case e9.STATE_ROTATE:
          if (this.enableRotate === false) return;
          this.handleMoveRotate(t2.clientX, t2.clientY);
          break;
        case e9.STATE_DOLLY:
          if (this.enableZoom === false) return;
          this.handleMouseMoveDolly(t2);
          break;
        case e9.STATE_PAN:
          if (this.enablePan === false) return;
          this.handleMovePan(t2.clientX, t2.clientY);
      }
    }
    onMouseUp() {
      window.removeEventListener("mousemove", this.onMouseMove, false), window.removeEventListener("mouseup", this.onMouseUp, false), this.state = e9.STATE_NONE;
    }
    onMouseWheel(t2) {
      this.enabled && this.enableZoom && (this.state === e9.STATE_NONE || this.state === e9.STATE_ROTATE) && (t2.stopPropagation(), t2.preventDefault(), t2.deltaY < 0 ? this.dolly(1 / this.getZoomScale()) : t2.deltaY > 0 && this.dolly(this.getZoomScale()));
    }
    onTouchStart(t2) {
      if (this.enabled) switch (t2.preventDefault(), t2.touches.length) {
        case 1:
          if (this.enableRotate === false) return;
          this.rotateStart.reset(t2.touches[0].pageX, t2.touches[0].pageY), this.state = e9.STATE_ROTATE;
          break;
        case 2:
          if (this.enableZoom === false && this.enablePan === false) return;
          this.handleTouchStartDollyPan(t2), this.state = e9.STATE_DOLLY_PAN;
          break;
        default:
          this.state = e9.STATE_NONE;
      }
    }
    onTouchMove(t2) {
      if (this.enabled) switch (t2.preventDefault(), t2.stopPropagation(), t2.touches.length) {
        case 1:
          if (this.enableRotate === false) return;
          this.handleMoveRotate(t2.touches[0].pageX, t2.touches[0].pageY);
          break;
        case 2:
          if (this.enableZoom === false && this.enablePan === false) return;
          this.handleTouchMoveDollyPan(t2);
          break;
        default:
          this.state = e9.STATE_NONE;
      }
    }
    onTouchEnd() {
      this.enabled && (this.state = e9.STATE_NONE);
    }
    onContextMenu(e11) {
      this.enablePan && this.enabled && e11.preventDefault();
    }
    addHandlers() {
      this.element.addEventListener("contextmenu", this.onContextMenu, false), this.element.addEventListener("mousedown", this.onMouseDown, false), this.element.addEventListener("wheel", this.onMouseWheel, { passive: false }), this.element.addEventListener("touchstart", this.onTouchStart, { passive: false }), this.element.addEventListener("touchend", this.onTouchEnd, false), this.element.addEventListener("touchmove", this.onTouchMove, { passive: false });
    }
    removeHandlers() {
      this.element.removeEventListener("contextmenu", this.onContextMenu), this.element.removeEventListener("mousedown", this.onMouseDown), this.element.removeEventListener("wheel", this.onMouseWheel), this.element.removeEventListener("touchstart", this.onTouchStart), this.element.removeEventListener("touchend", this.onTouchEnd), this.element.removeEventListener("touchmove", this.onTouchMove), window.removeEventListener("mousemove", this.onMouseMove), window.removeEventListener("mouseup", this.onMouseUp);
    }
  };
  var we = class {
    gl;
    buffer;
    textures;
    depthTexture = null;
    depthBuffer = null;
    #e;
    #t = 0;
    #n = 0;
    #r = false;
    width;
    height;
    depth;
    stencil;
    target;
    constructor(e11, { data: t2, width: n2 = e11.canvas.width, height: r4 = e11.canvas.height, target: i2 = e11.FRAMEBUFFER, colour: a2 = 1, depth: o3 = true, stencil: s3 = false, depthTexture: c4 = true, depthFormat: l4, wrapS: u4 = e11.CLAMP_TO_EDGE, wrapT: d4 = e11.CLAMP_TO_EDGE, minFilter: f3 = e11.LINEAR, magFilter: p3 = f3, type: m3 = e11.UNSIGNED_BYTE, format: h3 = e11.RGBA, internalFormat: g3 = h3, unpackAlignment: _3 = 4, premultiplyAlpha: v3 = false, generateMipmaps: y3 = false } = {}) {
      this.gl = e11, this.width = n2, this.height = r4, this.depth = o3, this.stencil = s3, this.buffer = this.gl.createFramebuffer(), this.target = i2, m3 === e11.HALF_FLOAT && (g3 = e11.RGBA16F), this.textures = [];
      for (let i3 = 0; i3 < a2; i3++) this.textures.push(new S(e11, {
        data: t2,
        width: n2,
        height: r4,
        wrapS: u4,
        wrapT: d4,
        minFilter: f3,
        magFilter: p3,
        type: m3,
        format: h3,
        internalFormat: g3,
        unpackAlignment: _3,
        premultiplyAlpha: v3,
        flipY: false,
        generateMipmaps: y3
      }));
      if (this.#n = o3 && s3 ? e11.DEPTH_STENCIL_ATTACHMENT : o3 ? e11.DEPTH_ATTACHMENT : e11.STENCIL_ATTACHMENT, c4 instanceof S) this.depthTexture = c4;
      else if (o3 && c4) {
        let t3 = l4 ?? (s3 ? e11.DEPTH24_STENCIL8 : e11.DEPTH_COMPONENT24);
        this.depthTexture = new S(e11, {
          width: n2,
          height: r4,
          minFilter: e11.NEAREST,
          magFilter: e11.NEAREST,
          generateMipmaps: false,
          format: s3 ? e11.DEPTH_STENCIL : e11.DEPTH_COMPONENT,
          internalFormat: t3,
          type: Te(e11, t3, s3)
        }), this.#r = true;
      } else (o3 || s3) && (this.#t = o3 ? l4 ?? (s3 ? e11.DEPTH24_STENCIL8 : e11.DEPTH_COMPONENT24) : e11.STENCIL_INDEX8);
      this.#i(), this.#e = e11.renderer.contextVersion, e11.renderer.track(this);
    }
    #i() {
      this.gl.renderer.bindFramebuffer({
        target: this.target,
        buffer: this.buffer
      });
      let e11 = [];
      if (this.textures.forEach((t2, n2) => {
        t2.update(), this.gl.framebufferTexture2D(this.target, this.gl.COLOR_ATTACHMENT0 + n2, this.gl.TEXTURE_2D, t2.texture, 0), e11.push(this.gl.COLOR_ATTACHMENT0 + n2);
      }), e11.length > 1 && this.gl.drawBuffers(e11), this.depthTexture) this.depthTexture.update(), this.gl.framebufferTexture2D(this.target, this.#n, this.gl.TEXTURE_2D, this.depthTexture.texture, 0);
      else if (this.#t) {
        let e12 = this.gl;
        this.depthBuffer = e12.createRenderbuffer(), e12.bindRenderbuffer(e12.RENDERBUFFER, this.depthBuffer), e12.renderbufferStorage(e12.RENDERBUFFER, this.#t, this.width, this.height), e12.framebufferRenderbuffer(this.target, this.#n, e12.RENDERBUFFER, this.depthBuffer), e12.bindRenderbuffer(e12.RENDERBUFFER, null);
      }
      this.gl.renderer.bindFramebuffer({ target: this.target });
    }
    resize(e11, t2) {
      if (e11 === this.width && t2 === this.height) return;
      this.width = e11, this.height = t2;
      let n2 = this.depthTexture ? [...this.textures, this.depthTexture] : this.textures;
      for (let r4 of n2) r4.width = e11, r4.height = t2, r4.data = null, r4.needsUpdate = true, r4.update();
      if (this.depthBuffer) {
        let n3 = this.gl;
        n3.bindRenderbuffer(n3.RENDERBUFFER, this.depthBuffer), n3.renderbufferStorage(n3.RENDERBUFFER, this.#t, e11, t2), n3.bindRenderbuffer(n3.RENDERBUFFER, null);
      }
    }
    restoreContext() {
      this.#e !== this.gl.renderer.contextVersion && (this.#e = this.gl.renderer.contextVersion, this.textures.forEach((e11) => e11.restoreContext()), this.depthTexture?.restoreContext(), this.buffer = this.gl.createFramebuffer(), this.#i());
    }
    get texture() {
      return this.textures[0];
    }
    remove() {
      this.gl.renderer.state.framebuffer === this.buffer && this.gl.renderer.bindFramebuffer({ target: this.target }), this.gl.deleteFramebuffer(this.buffer), this.textures.forEach((e11) => e11.remove()), this.#r && this.depthTexture?.remove(), this.depthBuffer && this.gl.deleteRenderbuffer(this.depthBuffer), this.gl.renderer.untrack(this);
    }
  };
  function Te(e11, t2, n2) {
    switch (t2) {
      case e11.DEPTH_COMPONENT32F:
        return e11.FLOAT;
      case e11.DEPTH32F_STENCIL8:
        return e11.FLOAT_32_UNSIGNED_INT_24_8_REV;
      case e11.DEPTH24_STENCIL8:
        return e11.UNSIGNED_INT_24_8;
    }
    return n2 ? e11.UNSIGNED_INT_24_8 : e11.UNSIGNED_INT;
  }
  var Ee = { flipFaces: false };
  var De = class {
    gl;
    program;
    count;
    #e;
    #t;
    #n;
    #r;
    #i;
    #a = 0;
    #o = /* @__PURE__ */ new Map();
    #s;
    #c;
    constructor(e11, t2) {
      this.gl = e11, this.#e = t2, this.program = t2.program, this.#n = t2.usage ?? e11.DYNAMIC_COPY, this.#r = this.program.transformFeedbackBufferMode === "interleaved", this.#t = this.#l(), this.#c = {
        program: this.program,
        mode: e11.POINTS
      };
      let n2 = t2.attributes[this.#t[0]];
      this.count = t2.count ?? n2.data.length / n2.size;
      for (let e12 of this.#t) {
        let { size: n3, data: r4 } = t2.attributes[e12];
        if (r4.length < this.count * n3) throw Error(`TransformFeedback attribute ${e12} has ${r4.length} values; ${this.count} vertices of size ${n3} need ${this.count * n3}`);
      }
      this.#i = [this.#u(), this.#u()], this.#f(), this.#s = e11.renderer.contextVersion, e11.renderer.track(this);
    }
    #l() {
      let { attributes: e11 } = this.#e, t2 = this.program.transformFeedbackVaryings, n2 = Object.keys(e11);
      if (!n2.length) throw Error("TransformFeedback needs at least one attribute");
      let r4 = t2.filter((t3) => !n2.some((n3) => e11[n3].varying === t3)), i2 = n2.filter((n3) => !t2.includes(e11[n3].varying)), a2 = t2.filter((t3) => n2.filter((n3) => e11[n3].varying === t3).length > 1);
      if (r4.length || i2.length || a2.length) throw Error("TransformFeedback attributes must match the program's transformFeedbackVaryings. " + (r4.length ? `No attribute captures ${r4.join(", ")}. ` : "") + (i2.length ? `${i2.map((t3) => `${t3} (${e11[t3].varying})`).join(", ")} not in the program's varyings. ` : "") + (a2.length ? `More than one attribute captures ${a2.join(", ")}.` : ""));
      return n2.sort((n3, r5) => t2.indexOf(e11[n3].varying) - t2.indexOf(e11[r5].varying));
    }
    #u() {
      let { gl: e11 } = this, { attributes: t2, staticAttributes: n2 } = this.#e, r4 = this.#t, i2 = this.#r ? [e11.createBuffer()] : r4.map(() => e11.createBuffer()), a2 = this.#r ? r4.reduce((e12, n3) => e12 + t2[n3].size, 0) * 4 : 0, o3 = 0, s3 = {};
      r4.forEach((e12, n3) => {
        let { size: r5, data: c5 } = t2[e12];
        s3[e12] = new V({
          size: r5,
          stride: a2,
          offset: o3,
          count: this.count,
          data: c5,
          buffer: i2[this.#r ? 0 : n3],
          external: true
        }), this.#r && (o3 += r5 * 4);
      });
      let c4 = new q(e11, {
        ...n2,
        ...s3
      });
      return c4.setDrawRange(0, this.count), {
        buffers: i2,
        feedback: this.#d(i2),
        geometry: c4,
        attributes: s3
      };
    }
    #d(e11) {
      let { gl: t2 } = this, n2 = t2.createTransformFeedback();
      return t2.bindTransformFeedback(t2.TRANSFORM_FEEDBACK, n2), e11.forEach((e12, n3) => t2.bindBufferBase(t2.TRANSFORM_FEEDBACK_BUFFER, n3, e12)), t2.bindTransformFeedback(t2.TRANSFORM_FEEDBACK, null), t2.bindBuffer(t2.TRANSFORM_FEEDBACK_BUFFER, null), n2;
    }
    #f() {
      let { gl: e11 } = this, { attributes: t2 } = this.#e, n2 = this.#t, r4;
      if (this.#r) {
        let e12 = n2.map((e13) => t2[e13].size), i2 = e12.reduce((e13, t3) => e13 + t3, 0), a2 = new Float32Array(this.count * i2);
        for (let r5 = 0, i3 = 0; r5 < this.count; r5++) n2.forEach((n3, o3) => {
          let s3 = e12[o3];
          a2.set(t2[n3].data.subarray(r5 * s3, (r5 + 1) * s3), i3), i3 += s3;
        });
        r4 = [a2];
      } else r4 = n2.map((e12) => t2[e12].data.subarray(0, this.count * t2[e12].size));
      for (let t3 of this.#i) t3.buffers.forEach((t4, n3) => {
        e11.bindBuffer(e11.ARRAY_BUFFER, t4), e11.bufferData(e11.ARRAY_BUFFER, r4[n3], this.#n);
      });
      e11.bindBuffer(e11.ARRAY_BUFFER, null), e11.renderer.state.boundBuffer = null, this.#a = 0, this.#p();
    }
    #p() {
      let e11 = this.#i[this.#a];
      this.#o.forEach(this.#m, e11);
    }
    #m(e11) {
      e11.attribute.buffer = this.attributes[e11.name].buffer;
    }
    attribute(e11, { instanced: t2 = 0 } = {}) {
      let n2 = this.#i[this.#a].attributes[e11];
      if (!n2) throw Error(`TransformFeedback has no attribute called ${e11}`);
      let r4 = `${e11}:${t2}`, i2 = this.#o.get(r4);
      if (!i2) {
        let { size: a2, offset: o3, stride: s3, buffer: c4 } = n2;
        i2 = {
          name: e11,
          attribute: new V({
            size: a2,
            offset: o3,
            stride: s3,
            instanced: t2,
            count: this.count,
            data: this.#e.attributes[e11].data,
            buffer: c4,
            external: true
          })
        }, this.#o.set(r4, i2);
      }
      return i2.attribute;
    }
    step() {
      let { gl: e11, program: t2 } = this, n2 = e11.renderer;
      if (n2.contextLost || !t2.linked) return;
      let r4 = this.#i[this.#a], i2 = this.#i[1 - this.#a];
      t2.use(Ee), n2.enable(e11.RASTERIZER_DISCARD), n2.state.boundBuffer !== null && (e11.bindBuffer(e11.ARRAY_BUFFER, null), n2.state.boundBuffer = null), e11.bindTransformFeedback(e11.TRANSFORM_FEEDBACK, i2.feedback), e11.beginTransformFeedback(e11.POINTS), r4.geometry.draw(this.#c), e11.endTransformFeedback(), e11.bindTransformFeedback(e11.TRANSFORM_FEEDBACK, null), n2.disable(e11.RASTERIZER_DISCARD), this.#a = 1 - this.#a, this.#p();
    }
    reset() {
      this.#f();
    }
    restoreContext() {
      if (this.#s !== this.gl.renderer.contextVersion) {
        this.#s = this.gl.renderer.contextVersion, this.program.restoreContext();
        for (let e11 of this.#i) e11.buffers = e11.buffers.map(() => this.gl.createBuffer()), this.#t.forEach((t2, n2) => {
          e11.attributes[t2].buffer = e11.buffers[this.#r ? 0 : n2];
        }), e11.feedback = this.#d(e11.buffers);
        this.#f();
      }
    }
    remove() {
      let { gl: e11 } = this;
      for (let t2 of this.#i) t2.buffers.forEach((t3) => e11.deleteBuffer(t3)), e11.deleteTransformFeedback(t2.feedback), t2.geometry.remove();
      e11.renderer.untrack(this);
    }
  };
  var Oe = class extends q {
    constructor(e11, { attributes: t2 = {} } = {}) {
      Object.assign(t2, {
        position: new V({
          size: 2,
          data: new Float32Array([
            -1,
            -1,
            3,
            -1,
            -1,
            3
          ])
        }),
        uv: new V({
          size: 2,
          data: new Float32Array([
            0,
            0,
            2,
            0,
            0,
            2
          ])
        })
      }), super(e11, t2);
    }
  };
  var Y = class e10 extends q {
    constructor(t2, { width: n2 = 1, height: r4 = 1, widthSegments: i2 = 1, heightSegments: a2 = 1, attributes: o3 = {} } = {}) {
      let s3 = i2, c4 = a2, l4 = (s3 + 1) * (c4 + 1), u4 = s3 * c4 * 6, d4 = new Float32Array(l4 * 3), f3 = new Float32Array(l4 * 3), p3 = new Float32Array(l4 * 2), m3 = u4 > 65536 ? new Uint32Array(u4) : new Uint16Array(u4);
      e10.buildPlane(d4, f3, p3, m3, n2, r4, 0, s3, c4);
      let h3 = Object.assign({}, o3, {
        position: new V({
          size: 3,
          data: d4
        }),
        normal: new V({
          size: 3,
          data: f3
        }),
        uv: new V({
          size: 2,
          data: p3
        }),
        index: new V({ data: m3 })
      });
      super(t2, h3);
    }
    static buildPlane(e11, t2, n2, r4, i2, a2, o3, s3, c4, l4 = 0, u4 = 1, d4 = 2, f3 = 1, p3 = -1, m3 = 0, h3 = 0) {
      let g3 = m3, _3 = i2 / s3, v3 = a2 / c4;
      for (let y3 = 0; y3 <= c4; y3++) {
        let b3 = y3 * v3 - a2 / 2;
        for (let a3 = 0; a3 <= s3; a3++, m3++) {
          let v4 = a3 * _3 - i2 / 2;
          if (e11[m3 * 3 + l4] = v4 * f3, e11[m3 * 3 + u4] = b3 * p3, e11[m3 * 3 + d4] = o3 / 2, t2[m3 * 3 + l4] = 0, t2[m3 * 3 + u4] = 0, t2[m3 * 3 + d4] = o3 >= 0 ? 1 : -1, n2[m3 * 2] = a3 / s3, n2[m3 * 2 + 1] = 1 - y3 / c4, y3 === c4 || a3 === s3) continue;
          let x2 = g3 + a3 + y3 * (s3 + 1), S2 = g3 + a3 + (y3 + 1) * (s3 + 1), C2 = g3 + a3 + (y3 + 1) * (s3 + 1) + 1, w2 = g3 + a3 + y3 * (s3 + 1) + 1;
          r4[h3 * 6] = x2, r4[h3 * 6 + 1] = S2, r4[h3 * 6 + 2] = w2, r4[h3 * 6 + 3] = S2, r4[h3 * 6 + 4] = C2, r4[h3 * 6 + 5] = w2, h3++;
        }
      }
    }
  };
  var ke = class extends q {
    constructor(e11, { width: t2 = 1, height: n2 = 1, depth: r4 = 1, widthSegments: i2 = 1, heightSegments: a2 = 1, depthSegments: o3 = 1, attributes: s3 = {} } = {}) {
      let c4 = i2, l4 = a2, u4 = o3, d4 = (c4 + 1) * (l4 + 1) * 2 + (c4 + 1) * (u4 + 1) * 2 + (l4 + 1) * (u4 + 1) * 2, f3 = (c4 * l4 * 2 + c4 * u4 * 2 + l4 * u4 * 2) * 6, p3 = new Float32Array(d4 * 3), m3 = new Float32Array(d4 * 3), h3 = new Float32Array(d4 * 2), g3 = d4 > 65536 ? new Uint32Array(f3) : new Uint16Array(f3), _3 = 0, v3 = 0;
      Y.buildPlane(p3, m3, h3, g3, r4, n2, t2, u4, l4, 2, 1, 0, -1, -1, _3, v3), _3 += (u4 + 1) * (l4 + 1), v3 += u4 * l4, Y.buildPlane(p3, m3, h3, g3, r4, n2, -t2, u4, l4, 2, 1, 0, 1, -1, _3, v3), _3 += (u4 + 1) * (l4 + 1), v3 += u4 * l4, Y.buildPlane(p3, m3, h3, g3, t2, r4, n2, u4, c4, 0, 2, 1, 1, 1, _3, v3), _3 += (c4 + 1) * (u4 + 1), v3 += c4 * u4, Y.buildPlane(p3, m3, h3, g3, t2, r4, -n2, u4, c4, 0, 2, 1, 1, -1, _3, v3), _3 += (c4 + 1) * (u4 + 1), v3 += c4 * u4, Y.buildPlane(p3, m3, h3, g3, t2, n2, -r4, c4, l4, 0, 1, 2, -1, -1, _3, v3), _3 += (c4 + 1) * (l4 + 1), v3 += c4 * l4, Y.buildPlane(p3, m3, h3, g3, t2, n2, r4, c4, l4, 0, 1, 2, 1, -1, _3, v3);
      let y3 = Object.assign({}, s3, {
        position: new V({
          size: 3,
          data: p3
        }),
        normal: new V({
          size: 3,
          data: m3
        }),
        uv: new V({
          size: 2,
          data: h3
        }),
        index: new V({ data: g3 })
      });
      super(e11, y3);
    }
  };

  // src/shaders/simulate.vert.js
  var simulate_vert_default = (
    /* glsl */
    `#version 300 es
precision highp float;

// Transform feedback step: one vertex per prism. Each prism belongs to a
// route; it is born in a small cloud around the route's (slowly wandering)
// origin and carried by a curl-noise current, so prisms born together travel
// together as a ribbon. The whole flow is held inside a container shape,
// described by a signed distance function.

in vec4 a_position; // xyz, age (negative = not born yet)
in vec4 a_velocity; // xyz, lifespan
in vec4 a_meta;     // palette slot, generation
in vec4 a_seed;     // x: route, y/z: place in the ribbon, w: size

uniform float u_time;
uniform float u_dt;
uniform float u_routes;
uniform float u_slot;       // palette slot newborns adopt
uniform float u_flowScale;  // noise frequency
uniform float u_flowSpeed;
uniform float u_evolve;     // how quickly the current itself changes
uniform float u_drift;      // steady push along +x
uniform float u_steer;      // how quickly prisms turn into the current
uniform float u_spawnRadius;
uniform vec2 u_life;        // min, max lifespan (s)
uniform vec3 u_bounds;      // half extents of the slab: width and height from the viewport, depth from u_shapeSize
uniform float u_shape;      // 0 slab, 1 sphere, 2 torus, 3 capsule, 4 wave sheet
uniform float u_shapeSize;
uniform float u_cling;      // 0 = fill the shape, 1 = flow over its surface

out vec4 v_position;
out vec4 v_velocity;
out vec4 v_meta;

const float FADE = 1.4; // seconds a prism takes to shrink away

vec3 hash33(vec3 p3) {
  p3 = fract(p3 * vec3(.1031, .1030, .0973));
  p3 += dot(p3, p3.yxz + 33.33);
  return fract((p3.xxy + p3.yxx) * p3.zyx);
}

// Simplex noise, Ashima Arts / Stefan Gustavson (MIT)
vec4 permute(vec4 x) { return mod(((x * 34.) + 1.) * x, 289.); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - .85373472095314 * r; }
float snoise(vec3 v) {
  const vec2 C = vec2(1. / 6., 1. / 3.);
  const vec4 D = vec4(0., .5, 1., 2.);
  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1. - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + 2. * C.xxx;
  vec3 x3 = x0 - 1. + 3. * C.xxx;
  i = mod(i, 289.);
  vec4 p = permute(permute(permute(i.z + vec4(0., i1.z, i2.z, 1.)) + i.y + vec4(0., i1.y, i2.y, 1.)) + i.x + vec4(0., i1.x, i2.x, 1.));
  float n_ = 1. / 7.;
  vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49. * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7. * x_);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1. - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0) * 2. + 1.;
  vec4 s1 = floor(b1) * 2. + 1.;
  vec4 sh = -step(h, vec4(0.));
  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.);
  m = m * m;
  return 42. * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}

// three decorrelated noises drifting through time: the vector potential
vec3 potential(vec3 p) {
  float t = u_time * u_evolve;
  return vec3(
    snoise(p + vec3(0., 0., t)),
    snoise(p + vec3(31.4, -12.7, -t)),
    snoise(p + vec3(-9.2, 47.1, t * .7))
  );
}

// divergence-free, so the current neither bunches nor thins out prisms
vec3 curl(vec3 p) {
  const float e = .05;
  vec3 dx = vec3(e, 0., 0.), dy = vec3(0., e, 0.), dz = vec3(0., 0., e);
  vec3 px0 = potential(p - dx), px1 = potential(p + dx);
  vec3 py0 = potential(p - dy), py1 = potential(p + dy);
  vec3 pz0 = potential(p - dz), pz1 = potential(p + dz);
  return vec3(
    (py1.z - py0.z) - (pz1.y - pz0.y),
    (pz1.x - pz0.x) - (px1.z - px0.z),
    (px1.y - px0.y) - (py1.x - py0.x)
  ) / (2. * e);
}

// --- container shapes (distance functions after Inigo Quilez)
float sdBox(vec3 p, vec3 b) {
  vec3 q = abs(p) - b;
  return length(max(q, 0.)) + min(max(q.x, max(q.y, q.z)), 0.);
}

float container(vec3 p) {
  float S = u_shapeSize;
  int shape = int(u_shape + .5);
  if (shape == 1) return length(p) - S; // sphere
  if (shape == 2) { // torus, facing the viewer
    vec2 q = vec2(length(p.xy) - S * .95, p.z);
    return length(q) - S * .4;
  }
  if (shape == 3) { // capsule lying along x
    vec3 q = p;
    q.x -= clamp(q.x, -S * 1.3, S * 1.3);
    return length(q) - S * .6;
  }
  if (shape == 4) { // a rippling sheet across the view
    float wave = S * .4 * sin(p.x * 3. / S + u_time * .1) * cos(p.y * 2. / S - u_time * .07);
    // vertical distance overstates the true one on the slopes; scale it down
    float sheet = (abs(p.z - wave) - S * .35) * .7;
    vec2 q = abs(p.xy) - u_bounds.xy; // trimmed to the view's width and height
    float sides = length(max(q, 0.)) + min(max(q.x, q.y), 0.);
    return max(sheet, sides);
  }
  return sdBox(p, u_bounds); // slab
}

vec3 containerNormal(vec3 p) {
  const vec2 e = vec2(.05, 0.);
  vec3 g = vec3(
    container(p + e.xyy) - container(p - e.xyy),
    container(p + e.yxy) - container(p - e.yxy),
    container(p + e.yyx) - container(p - e.yyx)
  );
  // flat spots (e.g. deep inside a slab) have no gradient; avoid NaNs there
  return g / max(length(g), 1e-6);
}

// how far inside a wall the current starts to turn back
float wallMargin() {
  int shape = int(u_shape + .5);
  return shape == 0 ? min(u_bounds.z, u_bounds.y) * .3 : u_shapeSize * (shape == 4 ? .12 : .2);
}

vec3 current(vec3 p) {
  vec3 v = curl(p * u_flowScale) * u_flowSpeed * .5;
  v.x += u_drift;

  float d = container(p);
  vec3 n = containerNormal(p);
  float m = wallMargin();
  // cling: move along the surface rather than through it, and draw in
  // toward it from either side
  v -= n * dot(v, n) * u_cling * .85;
  v -= n * clamp(d / m, -1., 1.) * u_flowSpeed * 1.5 * u_cling;
  // fold back inward near the walls, so ribbons curl over
  v -= n * smoothstep(-m, m * .7, d) * u_flowSpeed * 1.5;
  return v;
}

// each route's origin wanders slowly around its own home inside the shape:
// a point in the shape's bounding box, pulled inside if it lands outside,
// and pulled toward the surface by cling
vec3 routeOrigin(float r) {
  vec3 h = hash33(vec3(r * 17.13, r * 3.71 + 1.3, 7.7));
  float S = u_shapeSize;
  int shape = int(u_shape + .5);
  vec3 box = shape == 0 || shape == 4 ? u_bounds
           : shape == 2 ? vec3(S * 1.35, S * 1.35, S * .4)
           : shape == 3 ? vec3(S * 1.9, S * .6, S * .6)
           : vec3(S);
  vec3 home = (h * 2. - 1.) * box * .9;
  home += sin(u_time * (.03 + h.zxy * .06) + h.yzx * 6.2831) * box * .15;
  for (int i = 0; i < 3; i++) {
    float d = container(home);
    vec3 n = containerNormal(home);
    if (d > 0.) home -= n * (d + h.z * wallMargin());
  }
  home -= containerNormal(home) * container(home) * u_cling;
  return home;
}

void main() {
  vec3 p = a_position.xyz;
  float age = a_position.w;
  vec3 vel = a_velocity.xyz;
  float life = a_velocity.w;
  vec4 meta = a_meta;

  bool waiting = age < 0.;
  age += u_dt;

  if (waiting && age < 0.) {
    // not born yet: hold still
  } else if (waiting || age > life) {
    // (re)birth around the route origin; the ribbon offset is fixed per prism
    float gen = meta.y + 1.;
    vec3 rnd = hash33(a_seed.xyz * 91.7 + gen * 1.618);
    // a flattish cloud, so ribbons start out as sheets facing the viewer
    vec3 cloud = (vec3(a_seed.y, a_seed.z, rnd.x) * 2. - 1.) * u_spawnRadius * vec3(1., 1., .35);
    p = routeOrigin(floor(a_seed.x * u_routes)) + cloud;
    vel = current(p);
    age = 0.;
    life = mix(u_life.x, u_life.y, rnd.z);
    meta = vec4(u_slot, gen, 0., 0.);
  } else {
    vel = mix(vel, current(p), 1. - exp(-u_dt * u_steer));
    p += vel * u_dt;
    // escaped the shape: cut its life short so it shrinks away (prism.vert.js
    // takes FADE to do it) and is reborn, rather than vanishing on the spot
    if (container(p) > wallMargin() * 1.5) life = min(life, age + FADE);
  }

  v_position = vec4(p, age);
  v_velocity = vec4(vel, life);
  v_meta = meta;
}
`
  );

  // src/shaders/prism.vert.js
  var prism_vert_default = (
    /* glsl */
    `#version 300 es
precision highp float;

// One instanced box per simulated prism, stretched along its velocity.
// Local box space: x = along the flow, y = up, z = across.

in vec3 position;
in vec3 normal;
in vec4 i_position; // xyz, age
in vec4 i_velocity; // xyz, lifespan
in vec4 i_meta;     // palette slot, generation
in vec4 i_seed;

uniform mat4 u_viewMatrix;
uniform mat4 u_projectionMatrix;
uniform sampler2D u_palette; // 4 x (2 * routes): rgb = a, b, c, d; alpha = length, offset, strength, ambience
uniform float u_routes;
uniform float u_size;
uniform float u_stretch;
uniform float u_uniformity;  // 0 = varied sizes and shapes, 1 = all alike
uniform float u_spread;      // palette distance across a ribbon
uniform float u_shimmer;     // palette drift with age
uniform float u_paletteScale;  // multiplies every route's palette length
uniform float u_paletteOffset; // added to every route's palette offset
uniform float u_unify;         // 0 = each route's own palette, 1 = all share one

out vec3 v_pos;
out vec3 v_normal;
out vec3 v_col;
flat out float v_dither;

const float TAU = 6.28318530718;

vec3 hash33(vec3 p3) {
  p3 = fract(p3 * vec3(.1031, .1030, .0973));
  p3 += dot(p3, p3.yxz + 33.33);
  return fract((p3.xxy + p3.yxx) * p3.zyx);
}

vec3 pal(float t, vec3 a, vec3 b, vec3 c, vec3 d) {
  return a + b * cos(TAU * (c * t + d));
}

void main() {
  float age = i_position.w;
  float life = i_velocity.w;
  vec3 h = hash33(i_seed.xyz * 57.3 + i_seed.w);
  v_dither = hash33(i_seed.zxy * 13.1 + 4.7).x;

  // grow in at birth, crumble away at the end
  // (the fade matches FADE in simulate.vert.js)
  float grow = age < 0. ? 0. : smoothstep(0., .9, age) * (1. - smoothstep(life - 1.4, life, age));

  // sizes skew small with the odd chunky block; uniformity pulls every
  // prism's size, proportions and roll toward the same values
  float s = u_size * mix(mix(.45, 1.7, pow(i_seed.w, 3.)), 1., u_uniformity) * grow;
  float speed = length(i_velocity.xyz);
  vec2 section = mix(vec2(mix(.35, .7, h.x), mix(.55, 1., h.y)), vec2(.52, .78), u_uniformity);
  vec3 dims = s * vec3(1.6 + u_stretch * speed * .25, section);

  // frame from the velocity, rolled a little per prism
  vec3 f = speed > 1e-4 ? i_velocity.xyz / speed : vec3(1., 0., 0.);
  vec3 up0 = abs(f.y) > .98 ? vec3(1., 0., 0.) : vec3(0., 1., 0.);
  vec3 r = normalize(cross(f, up0));
  vec3 u = cross(r, f);
  float roll = (h.z - .5) * .7 * (1. - u_uniformity);
  vec3 u2 = u * cos(roll) + r * sin(roll);
  vec3 r2 = r * cos(roll) - u * sin(roll);
  mat3 B = mat3(f, u2, r2);

  vec3 wp = i_position.xyz + B * (position * dims);
  vec3 wn = B * normal;

  // palette lookup: the route's row in the prism's palette slot
  float route = floor(i_seed.x * u_routes);
  int row = int(route + i_meta.x * u_routes);
  // unify blends every route toward the slot's first route, so all ribbons
  // can share one palette
  int row0 = int(i_meta.x * u_routes);
  vec4 A = mix(texelFetch(u_palette, ivec2(0, row), 0), texelFetch(u_palette, ivec2(0, row0), 0), u_unify);
  vec4 Bc = mix(texelFetch(u_palette, ivec2(1, row), 0), texelFetch(u_palette, ivec2(1, row0), 0), u_unify);
  vec4 C = mix(texelFetch(u_palette, ivec2(2, row), 0), texelFetch(u_palette, ivec2(2, row0), 0), u_unify);
  vec4 D = mix(texelFetch(u_palette, ivec2(3, row), 0), texelFetch(u_palette, ivec2(3, row0), 0), u_unify);
  // the palette input: the route's own phase, place across the ribbon and
  // age; scale multiplies all of it, so 0 gives each palette a single colour
  float t = hash33(vec3(route, 1.7, 3.1)).x * 8. + i_seed.y * u_spread + age * u_shimmer;
  vec3 col = D.a + C.a * pal(t * u_paletteScale * A.a + Bc.a + u_paletteOffset, A.rgb, Bc.rgb, C.rgb, D.rgb);
  v_col = clamp(col, 0., 1.) * (.93 + .14 * h.x);

  vec4 vp = u_viewMatrix * vec4(wp, 1.);
  v_pos = vp.xyz;
  v_normal = mat3(u_viewMatrix) * wn;
  gl_Position = u_projectionMatrix * vp;
}
`
  );

  // src/shaders/prism.frag.js
  var prism_frag_default = (
    /* glsl */
    `#version 300 es
precision highp float;

// Writes lit albedo to rgb and linear view depth to alpha, plus the
// view-space normal to a second target, for the post pass (as in Manifold).

in vec3 v_pos;
in vec3 v_normal;
in vec3 v_col;
flat in float v_dither; // per prism, so overlapping fades don't share holes

uniform float u_gloss;
uniform float u_nearFade; // distance prisms are fully solid from; 0 = off

layout(location = 0) out vec4 colour;
layout(location = 1) out vec4 normalOut;

void main() {
  // near the camera, drop a growing share of pixels (screen-door
  // transparency), so the G-buffer stays opaque for the post pass
  float fade = u_nearFade > 0. ? smoothstep(u_nearFade * .35, u_nearFade, -v_pos.z) : 1.;
  float threshold = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))) + v_dither);
  if (fade < 1. && fade <= threshold) discard;

  vec3 n = normalize(v_normal);
  vec3 V = normalize(-v_pos);
  vec3 L = normalize(vec3(-.45, .65, .6));
  float dif = max(dot(n, L), 0.);
  float back = max(dot(n, -L), 0.);
  float hemi = n.y * .5 + .5;

  // a soft sheen on the faces that catch the light, like lacquered card
  float spec = pow(max(dot(n, normalize(L + V)), 0.), 48.);
  float rim = pow(1. - max(dot(n, V), 0.), 4.);

  vec3 lit = v_col * (.52 + .5 * dif + .14 * hemi - .1 * back);
  lit += (spec * .45 + rim * .08) * u_gloss;
  colour = vec4(lit, -v_pos.z);
  normalOut = vec4(n, fade); // post.frag.js fades outlines and AO with it
}
`
  );

  // src/shaders/post.frag.js
  var post_frag_default = (
    /* glsl */
    `#version 300 es
precision highp float;
// samplers default to lowp, and some drivers (Mesa) really do read them back
// at half precision: depth then comes back in steps the outline test reads as
// edges, hatching faces seen at a glancing angle
precision highp sampler2D;

// Manifold's composite: geometry outlines, screen-space AO and fog into the
// background, here an IQ palette gradient as in Euphonic.

uniform sampler2D b_scene;
uniform sampler2D b_normal;
uniform float u_tanFov; // tan(fov / 2), for rebuilding view positions
uniform vec2 u_resolution;
uniform float u_time;
uniform float u_dpr;
uniform float u_lines;    // outline strength
uniform float u_ao;       // occlusion strength
uniform float u_aoRadius; // world units
uniform float u_fog;
uniform float u_fogStart;
uniform float u_dark; // 0 = light background, 1 = dark (eased)
uniform vec3 u_bgA;
uniform vec3 u_bgB;
uniform vec3 u_bgC;
uniform vec3 u_bgD;
uniform vec4 u_bgP; // length, offset, strength, ambience

out vec4 colour;

const float FAR = 1e4;
const float TAU = 6.28318530718;
const vec3 LUMA = vec3(.299, .587, .114);
const float BG_GRADIENT = .4; // how much of the background palette's gradient shows

float D(vec4 s) { return s.a > 0. ? s.a : FAR; }

vec3 viewPos(vec2 px, float d) {
  vec2 ndc = px / u_resolution * 2. - 1.;
  return vec3(ndc * vec2(u_tanFov * u_resolution.x / u_resolution.y, u_tanFov) * d, -d);
}

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
}

vec3 pal(float t, vec3 a, vec3 b, vec3 c, vec3 d) {
  return a + b * cos(TAU * (c * t + d));
}

vec3 sky(vec2 px) {
  vec2 uv = (px - .5 * u_resolution) / min(u_resolution.x, u_resolution.y);
  vec3 c = u_bgP.w + u_bgP.z * pal(uv.y * u_bgP.x + u_bgP.y, u_bgA, u_bgB, u_bgC, u_bgD);
  // keep the gradient subtle: 40% of its swing around the centre colour
  vec3 mid = u_bgP.w + u_bgP.z * pal(u_bgP.y, u_bgA, u_bgB, u_bgC, u_bgD);
  c = clamp(mix(mid, c, BG_GRADIENT), 0., 1.);
  // light: lift it toward a pale wash so the prisms read against it
  vec3 day = mix(c, vec3(dot(c, LUMA)) * .2 + .8, .55);
  // dark: keep the palette's hue as a deep tint, with a faint coloured glow
  vec3 night = c * .12 + .012;
  float glow = exp(-length(uv) * 2.5) * BG_GRADIENT;
  return mix(day + glow * .08, night + c * glow * .12, u_dark);
}

vec3 shade(vec2 px, vec3 bg) {
  ivec2 ip = ivec2(px);
  vec4 s = texelFetch(b_scene, ip, 0);
  float d = D(s);
  bool geom = d < FAR;

  // --- outlines from geometry, not colour (silhouette / crease / step)
  int lw = int(max(1., floor(u_dpr * .85 + .5)));
  vec3 P = viewPos(px, d);
  vec4 nc = texelFetch(b_normal, ip, 0);
  vec3 n = nc.xyz;
  float fa = geom ? nc.a : 1.; // near fade: 1 = solid (see prism.frag.js)
  float pixelSize = 2. * u_tanFov * d / u_resolution.y * float(lw);
  float edge = 0.;
  float dmin = d;
  vec3 ncol = s.rgb;
  for (int k = 0; k < 8; k++) {
    ivec2 o = ivec2(k == 0 || k == 1 || k == 7 ? 1 : k == 3 || k == 4 || k == 5 ? -1 : 0,
                    k == 1 || k == 2 || k == 3 ? 1 : k == 5 || k == 6 || k == 7 ? -1 : 0) * lw;
    ivec2 iq = clamp(ip + o, ivec2(0), ivec2(u_resolution) - 1);
    vec4 sn = texelFetch(b_scene, iq, 0);
    float dn = D(sn);
    bool ngeom = dn < FAR;
    vec4 nq = texelFetch(b_normal, iq, 0);
    // edges touching a faded prism fade with it, so its dither holes
    // don't light up as outlines
    float w = min(fa, ngeom ? nq.a : 1.);
    if (geom != ngeom) {
      edge = max(edge, w);
    } else if (geom) {
      edge = max(edge, smoothstep(.04, .15, 1. - dot(n, nq.xyz)) * w);
      vec3 Pn = viewPos(vec2(iq) + .5, dn);
      edge = max(edge, smoothstep(.75, 2.5, abs(dot(Pn - P, n)) / pixelSize) * w);
    }
    if (dn < dmin) {
      dmin = dn;
      ncol = sn.rgb;
    }
  }

  // --- screen-space ambient occlusion: the swirls' hollows go dark
  float ao = 1.;
  if (geom) {
    float occ = 0.;
    float rad = u_resolution.y * u_aoRadius / (2. * u_tanFov * d);
    float rot = hash(px) * TAU;
    for (int k = 0; k < 16; k++) {
      float f = (float(k) + .5) / 16.;
      float a = rot + float(k) * 2.39996;
      vec2 o = vec2(cos(a), sin(a)) * rad * sqrt(f);
      float diff = d - D(texture(b_scene, (px + o) / u_resolution));
      occ += smoothstep(.03, u_aoRadius * .5, diff) * (1. - smoothstep(u_aoRadius * 2., u_aoRadius * 5., diff));
    }
    ao = 1. - occ / 16. * .85 * u_ao * fa;
  }

  float fd = geom ? mix(d, dmin, edge) : dmin;
  float fx = max(fd - u_fogStart, 0.) / u_fog;
  float fog = fd >= FAR ? 1. : 1. - exp(-pow(fx, 1.3));

  vec3 col = geom ? s.rgb * ao : bg;

  vec3 tint = bg * (dot(col, LUMA) / max(dot(bg, LUMA), 1e-3));
  col = mix(col, tint, smoothstep(0., .7, fog) * .5);

  float lineFade = 1. - smoothstep(.25, .8, fog);
  col = mix(col, ncol * vec3(.4, .34, .38), edge * .7 * lineFade * u_lines);

  return mix(col, bg, fog);
}

void main() {
  vec2 px = gl_FragCoord.xy;
  vec3 bg = sky(px);
  vec3 col = shade(px, bg);

  vec2 q = (px - .5 * u_resolution) / u_resolution.y;
  col *= 1. - .18 * smoothstep(.5, 1.2, length(q));
  col = mix(vec3(dot(col, LUMA)), col, 1.08);

  col += (hash(px + fract(u_time)) - .5) * .02;

  colour = vec4(col, 1.);
}
`
  );

  // src/shaders/dof.frag.js
  var dof_frag_default = (
    /* glsl */
    `#version 300 es
precision highp float;
precision highp sampler2D;

// Depth of field over the finished composite: a gather along a golden-angle
// spiral, after Dennis Gustafsson's single-pass bokeh. A sample counts only
// if its own blur disc reaches this pixel, so soft foreground prisms spill
// over sharp ones behind them, but sharp ones don't smear over the soft.

uniform sampler2D b_composite;
uniform sampler2D b_scene; // linear view depth in alpha; 0 = background
uniform vec2 u_resolution;
uniform float u_dpr;
uniform float u_focus;    // view distance that's sharp
uniform float u_aperture; // blur, as a share of max, per unit of 1 - focus / depth
uniform float u_maxBlur;  // largest blur radius, css px

out vec4 colour;

const int SAMPLES = 64;
const float GOLDEN = 2.39996323;
const float FAR = 1e4;

float depthAt(vec2 uv) {
  float a = texture(b_scene, uv).a;
  return a > 0. ? a : FAR;
}

// blur radius in device px: grows with 1 / depth away from the focal plane,
// as a lens's does
float blur(float d) {
  return clamp(abs(1. - u_focus / d) * u_aperture, 0., 1.) * u_maxBlur * u_dpr;
}

void main() {
  vec2 px = 1. / u_resolution;
  vec2 uv = gl_FragCoord.xy * px;
  float d = depthAt(uv);
  float size = blur(d);
  vec3 col = texture(b_composite, uv).rgb;
  float tot = 1.;
  float R = u_maxBlur * u_dpr;
  float soft = max(.5, R / sqrt(float(SAMPLES)));
  for (int i = 0; i < SAMPLES; i++) {
    float r = R * sqrt((float(i) + .5) / float(SAMPLES));
    float a = float(i) * GOLDEN;
    vec2 suv = uv + vec2(cos(a), sin(a)) * r * px;
    float sd = depthAt(suv);
    float ss = blur(sd);
    // what's behind this pixel only bleeds over it as far as this pixel blurs
    if (sd > d) ss = min(ss, size * 2.);
    // samples whose disc doesn't reach here add the running average: no change
    float m = smoothstep(r - soft, r + soft, ss);
    col += mix(col / tot, texture(b_composite, suv).rgb, m);
    tot += 1.;
  }
  colour = vec4(col / tot, 1.);
}
`
  );

  // src/shaders/debug.js
  var debugPointsVert = (
    /* glsl */
    `#version 300 es
precision highp float;

in vec4 a_position; // xyz, age
in vec4 a_velocity; // xyz, lifespan
in vec4 a_meta;     // palette slot, generation
in vec4 a_seed;

uniform vec2 u_grid; // debug target size, in texels

flat out vec4 v_position;
flat out vec4 v_velocity;
flat out vec4 v_meta;
flat out vec4 v_seed;

void main() {
  float i = float(gl_VertexID);
  vec2 cell = vec2(mod(i, u_grid.x), floor(i / u_grid.x));
  gl_Position = vec4((cell + .5) / u_grid * 2. - 1., 0., 1.);
  gl_PointSize = 1.;
  v_position = a_position;
  v_velocity = a_velocity;
  v_meta = a_meta;
  v_seed = a_seed;
}
`
  );
  var debugPointsFrag = (
    /* glsl */
    `#version 300 es
precision highp float;

flat in vec4 v_position;
flat in vec4 v_velocity;
flat in vec4 v_meta;
flat in vec4 v_seed;

layout(location = 0) out vec4 outPosition;
layout(location = 1) out vec4 outVelocity;
layout(location = 2) out vec4 outMeta;
layout(location = 3) out vec4 outSeed;

void main() {
  outPosition = v_position;
  outVelocity = v_velocity;
  outMeta = v_meta;
  outSeed = v_seed;
}
`
  );
  var debugTileVert = (
    /* glsl */
    `#version 300 es
in vec3 position;

uniform vec4 u_rect; // x0, y0, x1, y1 in clip space

out vec2 v_uv;

void main() {
  v_uv = position.xy * .5 + .5;
  gl_Position = vec4(mix(u_rect.xy, u_rect.zw, v_uv), 0., 1.);
}
`
  );
  var debugTileFrag = (
    /* glsl */
    `#version 300 es
precision highp float;
precision highp sampler2D;

in vec2 v_uv;

uniform float u_mode; // index into DEBUG_TILES in main.js
uniform vec2 u_grid;
uniform float u_total; // particles simulated
uniform float u_count; // particles drawn
uniform vec3 u_bounds;
uniform float u_speedRange;
uniform float u_fog;

uniform sampler2D b_dbgPosition;
uniform sampler2D b_dbgVelocity;
uniform sampler2D b_dbgMeta;
uniform sampler2D b_dbgSeed;
uniform sampler2D b_scene;
uniform sampler2D b_normal;
uniform sampler2D b_composite;

out vec4 colour;

vec4 fetch(sampler2D t) {
  return texelFetch(t, ivec2(v_uv * vec2(textureSize(t, 0))), 0);
}

vec3 checker() {
  vec2 c = floor(gl_FragCoord.xy / 6.);
  return vec3(mod(c.x + c.y, 2.) * .06 + .1);
}

void main() {
  if (any(greaterThan(v_uv, vec2(1.)))) discard;
  int mode = int(u_mode + .5);
  vec3 col;

  if (mode <= 4) {
    // simulation buffers: texel i is particle i
    ivec2 cell = ivec2(v_uv * u_grid);
    float index = float(cell.y) * u_grid.x + float(cell.x);
    if (index >= u_total) {
      colour = vec4(checker(), 1.);
      return;
    }
    vec4 p = texelFetch(b_dbgPosition, cell, 0);
    vec4 v = texelFetch(b_dbgVelocity, cell, 0);
    float age = p.w;
    float life = v.w;
    if (mode == 0) {
      col = age < 0. ? vec3(.3) : clamp(p.xyz / u_bounds * .5 + .5, 0., 1.);
    } else if (mode == 1) {
      col = age < 0. ? vec3(.15, .3, .85)
        : age > life ? vec3(.9, .15, .1)
        : vec3(age / max(life, 1e-3));
    } else if (mode == 2) {
      float speed = length(v.xyz);
      vec3 dir = speed > 1e-4 ? v.xyz / speed : vec3(0.);
      col = (dir * .5 + .5) * mix(.2, 1., clamp(speed / u_speedRange, 0., 1.));
    } else if (mode == 3) {
      vec4 m = texelFetch(b_dbgMeta, cell, 0);
      bool second = m.x > .5;
      col = vec3(second ? .1 : .9, fract(m.y * .618034), second ? .9 : .1);
    } else {
      col = texelFetch(b_dbgSeed, cell, 0).xyz;
    }
    // past the prism count: simulated, but not drawn
    if (index >= u_count) col *= .3;
  } else if (mode == 5) {
    vec4 s = fetch(b_scene);
    col = s.a > 0. ? s.rgb : checker();
  } else if (mode == 6) {
    // linear view depth: white near, dark at the fog distance
    float d = fetch(b_scene).a;
    col = d > 0. ? vec3(1. - .9 * clamp(d / u_fog, 0., 1.)) : vec3(.05, .05, .15);
  } else if (mode == 7) {
    vec4 s = fetch(b_scene);
    col = s.a > 0. ? fetch(b_normal).xyz * .5 + .5 : vec3(0.);
  } else {
    col = fetch(b_composite).rgb;
  }
  colour = vec4(col, 1.);
}
`
  );

  // src/palettes.js
  var IQ = {
    1: [[0.9, 0.5, 0.5], [0.5, 0.5, 0.5], [1, 0.5, 1], [0.2, 0.2, 0.67]],
    2: [[0.4, 0.5, 0.6], [0.7, 0.5, 0.3], [0.5, 0.52, 0.53], [0.7, 0.65, 0.68]],
    3: [[1.2, 1.2, 0.2], [0.7, 0.2, 0.2], [0.5, 0.5, 1.3], [0.3, 0.3, 0.1]],
    4: [[0.5, 0.5, 0.5], [0.5, 0.5, 0.5], [1, 1, 1], [0, 0.33, 0.67]],
    5: [[0.5, 0.48, 1.2], [0.52, 0.5, 0.5], [1, 1, 0.8], [0.4, 0.4, 0.6]],
    6: [[0.5, 0.5, 0.5], [0.1, 0.5, 0.2], [0.5, 0, 0.7], [0.48, 0.5, 0.3]],
    7: [[0.85, 0.54, 0.41], [0.2, 0.4, 0.2], [2, 1, 1.1], [0.02, 0.25, 0.25]],
    8: [[0.6, 1.08, 0.6], [0.5, 0.5, 0.5], [0.5, 0.52, 0.53], [0.7, 0.65, 0.68]],
    9: [[1, 1, 1], [1.3, 1.3, 1.3], [1, 1, 1], [0.1, 0.1, 0.1]],
    10: [[0.5, 0.5, 0.5], [0.3, 0.32, 0.33], [1.01, 1.01, 1.01], [0.1, 0.1, 0.1]],
    11: [[2.9, 0.5, 0.5], [0.2, 0.2, 0.2], [1, 1, 1], [0.2, 0.2, 0.67]],
    12: [[0.4, 0.9, 0.9], [0.2, 0.2, 0.2], [1, 1, 1], [0.4, 0.2, 0.3]],
    13: [[0.6, 0.4, 0.2], [0.4, 0.4, 0.2], [0.8, 0.8, 0.81], [0.8, 1.9, 0.1]],
    14: [[0.3, 0, 0.3], [0.5, 0.3, 0], [0.1, 0.1, 0.1], [0.1, 0.9, 0.5]],
    15: [[0.5, 0.5, 0.5], [0.5, 0.5, 0.5], [1, 0.7, 0.4], [0, 0.15, 0.3]],
    16: [[0.3, 0.1, 0.9], [0.2, 0.1, 0.5], [0.1, 0.2, 1], [0.4, 0.35, 0.3]],
    17: [[0.01, 0.3, 0.01], [0.2, 0.1, 0.2], [0.5, 0.5, 0.2], [0, 0.1, 0.2]]
  };
  var TAU = Math.PI * 2;
  var BG = { offset: [-0.1, 0.1], strength: [1, 1], ambience: [0, 0] };
  var TRACK = { offset: [-0.1, 0.1], strength: [1, 1], ambience: [0, 0] };
  var scheme = (name, bg, tracks, { lockStrength, lockAmbience, weight = 1 } = {}) => ({
    name,
    weight,
    bg: { ...BG, ...bg },
    tracks: { ...TRACK, ...tracks },
    lockStrength,
    lockAmbience
  });
  var SCHEMES = [
    scheme(
      "Neon sunset",
      { palettes: [[1, 1], [4, 1]], length: [0.01, 0.3], offset: [0, 0.3], ambience: [-0.5, 0] },
      { palettes: [[1, 5], [4, 1]], length: [0.01, 0.4], ambience: [-0.5, 0] },
      { weight: 20 }
    ),
    scheme(
      "Peach pit",
      { palettes: [[7, 1]], length: [0.01, 0.5], offset: [0, 0.3], strength: [0.5, 1], ambience: [-0.2, 0] },
      { palettes: [[11, 20], [12, 1], [7, 1]], length: [0.01, 0.4], strength: [0.5, 1], ambience: [-0.5, 0] },
      { weight: 20 }
    ),
    scheme(
      "Silver dream",
      { palettes: [[10, 1]], length: [0.01, 0.5], offset: [0, 0.3], ambience: [-0.5, 0] },
      { palettes: [[9, 2], [10, 5]], length: [0.01, 5.4], strength: [0.3, 1], ambience: [-0.5, 0] }
    ),
    scheme(
      "Checkmate",
      { palettes: [[10, 1], [9, 1]], length: [0.01, 0.1], offset: [0, 3], ambience: [-0.5, 0] },
      { palettes: [[9, 2], [10, 5]], length: [0.6, 4], strength: [0.3, 1], ambience: [-0.5, 0] }
    ),
    scheme(
      "Halcyon",
      { palettes: [[13, 1]], length: [0.1, 0.5], offset: [0, 6] },
      { palettes: [[13, 5], [12, 2]], length: [0.1, 1], strength: [0.3, 1], ambience: [-0.5, 0] },
      { weight: 20, lockStrength: true, lockAmbience: true }
    ),
    scheme(
      "Somatic twilight",
      { palettes: [[14, 1]], length: [0.5, 3], offset: [0, 3], strength: [0.5, 1], ambience: [-0.1, 0.3] },
      { palettes: [[18, 5], [14, 10]], length: [0.6, 4], strength: [0.8, 1] },
      { weight: 20, lockStrength: true, lockAmbience: true }
    ),
    scheme(
      "Pastello",
      { palettes: [[15, 1], [2, 1]], length: [0.1, 0.5], offset: [0, 3], strength: [0.4, 0.5], ambience: [0.3, 0.3] },
      { palettes: [[15, 5]], length: [0.01, 0.2], offset: [-0.5, 0.5], strength: [0.4, 1.5], ambience: [-0.2, 0.4] },
      { weight: 20 }
    ),
    scheme(
      "Chromatic",
      { palettes: [[2, 1]], length: [0.1, 0.5], offset: [0, 3], strength: [0.4, 1], ambience: [0, 0.3] },
      { palettes: [[2, 5], [9, 2], [10, 5]], length: [0.1, 0.6], offset: [-0.5, 0.5] },
      { weight: 10 }
    ),
    scheme(
      "Living color",
      { palettes: [[10, 1]], length: [0.05, 0.2], offset: [0, 3], strength: [0.4, 1], ambience: [-0.5, 0] },
      { palettes: [[1, 5], [5, 2], [4, 2]], length: [0.01, 0.3], offset: [-0.5, 0.5] },
      { weight: 4 }
    ),
    scheme(
      "Fields of gold",
      { palettes: [[3, 1], [8, 1]], length: [0.05, 0.2], offset: [0, 3], strength: [0.6, 0.8], ambience: [0, 0.1] },
      { palettes: [[8, 5], [3, 5]], length: [0.05, 0.2], offset: [-0.5, 0.5], strength: [0.6, 0.8], ambience: [0, 0.1] },
      { weight: 2 }
    ),
    scheme(
      "Powder",
      { palettes: [[10, 1]], length: [0.05, 0.2], offset: [0, 3], strength: [0.6, 0.8], ambience: [0.3, 0.6] },
      { palettes: [[14, 5], [12, 5]], length: [0.1, 0.6], offset: [-0.5, 0.5], strength: [0.3, 0.8], ambience: [-0.3, 0.8] },
      { weight: 2 }
    ),
    scheme(
      "Night sky",
      { palettes: [[16, 1]], length: [0.1, 0.3], offset: [0, 6], strength: [0.3, 0.5] },
      { palettes: [[16, 5], [13, 5], [2, 5]], length: [0.1, 0.6], offset: [-0.5, 0.5], strength: [0.3, 0.8], ambience: [-0.3, 0.8] },
      { weight: 2 }
    ),
    scheme(
      "Sunset",
      { palettes: [[13, 1]], length: [0.1, 0.5], offset: [0, 6], strength: [0.8, 0.8], ambience: [0.2, 0.2] },
      { palettes: [[13, 5]], length: [0.1, 0.6], offset: [-0.5, 0.5], strength: [0.3, 0.8], ambience: [-0.3, 0.8] },
      { weight: 20 }
    ),
    scheme(
      "Coral reef",
      { palettes: [[12, 1]], length: [0.1, 0.5], offset: [0, 6], strength: [0.3, 0.5], ambience: [-0.4, -0.2] },
      { palettes: [[7, 8], [8, 5], [11, 1]], length: [0.01, 0.3], offset: [-0.5, 0.5], strength: [0.3, 0.8], ambience: [0, 0.2] },
      { weight: 2 }
    ),
    scheme(
      "Green dream",
      { palettes: [[8, 1], [3, 1]], length: [0.1, 0.5], offset: [0, 6], strength: [0.2, 0.5], ambience: [0, 0.5] },
      { palettes: [[3, 8], [8, 5]], length: [0.01, 0.3], offset: [-0.5, 0.5] },
      { weight: 10, lockStrength: true, lockAmbience: true }
    ),
    scheme(
      "Hypercolor",
      { palettes: [[4, 1]], length: [0.02, 0.3], offset: [0, 6], strength: [0.4, 1], ambience: [-0.3, 0.3] },
      { palettes: [[4, 8]], length: [0.01, 0.3], offset: [-0.5, 0.5] },
      { lockStrength: true, lockAmbience: true }
    ),
    scheme(
      "Convive",
      { palettes: [[15, 1]], length: [0.1, 0.3], offset: [6, 6], strength: [0.01, 0.3], ambience: [0, 0.1] },
      { palettes: [[16, 8], [14, 8], [13, 8]], length: [0.01, 0.3], offset: [-0.5, 0.5], strength: [0.8, 1], ambience: [0.1, 0.3] },
      { weight: 4 }
    ),
    scheme(
      "Deep forest",
      { palettes: [[17, 1]], length: [0.1, 0.3], offset: [6, 6], strength: [0.5, 1], ambience: [0, 0.1] },
      { palettes: [[17, 8], [8, 1], [3, 1]], length: [0.01, 0.3], offset: [-0.5, 0.5], strength: [0.5, 1], ambience: [0, 0.1] },
      { weight: 10 }
    )
  ];
  var between = ([lo, hi], rand = Math.random) => lo + rand() * (hi - lo);
  function weighted(options, rand = Math.random) {
    const total = options.reduce((s3, [, w2]) => s3 + w2, 0);
    let r4 = rand() * total;
    for (const [value, w2] of options) if ((r4 -= w2) <= 0) return value;
    return options[options.length - 1][0];
  }
  var pickScheme = () => weighted(SCHEMES.map((s3) => [s3, s3.weight]));
  var coeffs = (id) => IQ[id] ?? IQ[14];
  function seeded(seed) {
    let a2 = seed >>> 0;
    return () => {
      a2 = a2 + 1831565813 >>> 0;
      let t2 = a2;
      t2 = Math.imul(t2 ^ t2 >>> 15, t2 | 1);
      t2 ^= t2 + Math.imul(t2 ^ t2 >>> 7, t2 | 61);
      return ((t2 ^ t2 >>> 14) >>> 0) / 4294967296;
    };
  }
  var randomSeed = () => Math.floor(Math.random() * 1e6);
  function rollScheme(s3, routeCount, seed) {
    const rand = seeded(seed);
    const locked = {
      strength: s3.lockStrength ? between(s3.bg.strength, rand) : null,
      ambience: s3.lockAmbience ? between(s3.bg.ambience, rand) : null
    };
    const roll = (src) => ({
      coeffs: coeffs(weighted(src.palettes, rand)),
      length: between(src.length, rand),
      offset: between(src.offset, rand),
      strength: locked.strength ?? between(src.strength, rand),
      ambience: locked.ambience ?? between(src.ambience, rand)
    });
    return {
      name: s3.name,
      bg: roll({ ...s3.bg }),
      routes: Array.from({ length: routeCount }, () => roll(s3.tracks))
    };
  }

  // src/presets.js
  var PRESETS = {
    "Gold run": {
      scheme: "Halcyon",
      seed: 724287,
      paletteScale: 0.087,
      paletteOffset: 0.2609,
      speed: 0.6848,
      count: 28e3,
      flowScale: 0.0352,
      flowSpeed: 3.2,
      evolve: 0.3,
      drift: 3,
      steer: 10,
      spawnRadius: 4,
      lifeMin: 21.8043,
      lifeMax: 30,
      size: 0.6625,
      stretch: 0.3478,
      spread: 0,
      shimmer: 0,
      gloss: 2,
      lines: 0.2174,
      ao: 1.5,
      aoRadius: 3,
      fog: 156.3043,
      dark: true,
      autoOrbit: true,
      idleDelay: 5,
      orbitSpeed: 1,
      camera: {
        position: [0, 0, 58],
        target: [0, 0, 0]
      }
    },
    "In the thick": {
      scheme: "Halcyon",
      seed: 582915,
      paletteScale: 1,
      paletteOffset: 0,
      unify: 0,
      secondPalette: true,
      switchTime: 10,
      scheme2: "Peach pit",
      seed2: 89394,
      speed: 1,
      count: 1e5,
      flowScale: 0.085,
      flowSpeed: 1.5217,
      evolve: 0.035,
      drift: 0.5,
      steer: 4,
      spawnRadius: 1.8,
      lifeMin: 3,
      lifeMax: 8,
      size: 0.3,
      stretch: 3.913,
      spread: 0.35,
      shimmer: 0.015,
      gloss: 1,
      uniformity: 0,
      nearFade: 10,
      fov: 72.6087,
      lines: 0.55,
      ao: 1,
      aoRadius: 3,
      fog: 140,
      shape: "slab",
      shapeSize: 37.9565,
      cling: 0,
      dark: true,
      dof: true,
      focus: 0,
      aperture: 1.5,
      maxBlur: 14,
      camera: {
        position: [-14.6227, -10.1712, 0.7179],
        target: [0, 0, 0]
      }
    },
    "Green dream": {
      scheme: "Deep forest",
      seed: 880797,
      paletteScale: 4,
      paletteOffset: 0.2826,
      speed: 1.337,
      count: 1e5,
      flowScale: 0.1843,
      flowSpeed: 1.5217,
      evolve: 0.035,
      drift: 0.1304,
      steer: 4,
      spawnRadius: 1.8,
      lifeMin: 1,
      lifeMax: 4.1522,
      size: 0.5,
      stretch: 1,
      spread: 0,
      shimmer: 0.2,
      gloss: 1,
      lines: 0.3696,
      ao: 1.5,
      aoRadius: 3,
      fog: 20,
      dark: false,
      autoOrbit: true,
      idleDelay: 5,
      orbitSpeed: 1,
      camera: {
        position: [0, 0, 58],
        target: [0, 0, 0]
      }
    },
    Wonder: {
      scheme: "Peach pit",
      seed: 161301,
      paletteScale: 0,
      paletteOffset: 0,
      unify: 0,
      secondPalette: true,
      switchTime: 20,
      scheme2: "Coral reef",
      seed2: 959004,
      speed: 1,
      count: 1e5,
      flowScale: 0.085,
      flowSpeed: 3.2,
      evolve: 0.035,
      drift: 0.5,
      steer: 4,
      spawnRadius: 1.8,
      lifeMin: 6,
      lifeMax: 14,
      size: 0.125,
      stretch: 4,
      spread: 1.7826,
      shimmer: 0.1065,
      gloss: 0,
      lines: 0.3478,
      ao: 1.5,
      aoRadius: 3,
      fog: 140,
      shape: "slab",
      shapeSize: 12,
      cling: 0,
      dark: true,
      focus: 0,
      aperture: 5,
      maxBlur: 10,
      camera: {
        position: [0, 0, 58],
        target: [0, 0, 0]
      }
    },
    "Chunky Monkey": {
      scheme: "Neon sunset",
      seed: 144524,
      paletteScale: 1,
      paletteOffset: 0,
      unify: 0,
      secondPalette: true,
      switchTime: 20,
      scheme2: "Living color",
      seed2: 448364,
      speed: 0.6196,
      count: 15e3,
      flowScale: 0.0413,
      flowSpeed: 1.7391,
      evolve: 0.1337,
      drift: 0.5,
      steer: 4,
      spawnRadius: 1.8,
      lifeMin: 6,
      lifeMax: 14,
      size: 1.2,
      stretch: 0,
      spread: 0,
      shimmer: 0,
      gloss: 0,
      lines: 0,
      ao: 0.7663,
      aoRadius: 0.9,
      fog: 140,
      shape: "capsule",
      shapeSize: 12,
      cling: 0,
      dark: false,
      camera: {
        position: [0, 0, 58],
        target: [0, 0, 0]
      }
    },
    Ecosystem: {
      scheme: "Silver dream",
      seed: 148019,
      paletteScale: 1,
      paletteOffset: 0,
      unify: 0,
      secondPalette: true,
      switchTime: 5,
      scheme2: "Living color",
      seed2: 448364,
      speed: 1.337,
      count: 44e3,
      flowScale: 0.0413,
      flowSpeed: 1.7391,
      evolve: 0.1337,
      drift: 0.5,
      steer: 4,
      spawnRadius: 1.1598,
      lifeMin: 6,
      lifeMax: 14,
      size: 0.775,
      stretch: 0,
      spread: 4,
      shimmer: 0.2,
      gloss: 0,
      uniformity: 0,
      nearFade: 0,
      fov: 57.8261,
      lines: 0,
      ao: 0.7663,
      aoRadius: 0.9,
      fog: 140,
      shape: "sphere",
      shapeSize: 17.3913,
      cling: 0.6196,
      dark: false,
      camera: {
        position: [0, 0, 38.4784],
        target: [0, 0, 0]
      }
    },
    Mechanical: {
      scheme: "Chromatic",
      seed: 897181,
      paletteScale: 1,
      paletteOffset: 0,
      unify: 0,
      secondPalette: false,
      switchTime: 20,
      scheme2: "Peach pit",
      seed2: 89394,
      speed: 1,
      count: 1e5,
      flowScale: 0.085,
      flowSpeed: 1.5217,
      evolve: 0.035,
      drift: 0.5,
      steer: 4,
      spawnRadius: 1.8,
      lifeMin: 6,
      lifeMax: 14,
      size: 0.3,
      stretch: 3.913,
      spread: 0.35,
      shimmer: 0.015,
      gloss: 1,
      lines: 0.55,
      ao: 1,
      aoRadius: 3,
      fog: 140,
      shape: "slab",
      shapeSize: 12,
      cling: 0,
      dark: true,
      nearFade: 10,
      camera: {
        position: [-21.7416, -12.3207, 16.186],
        target: [0, 0, 0]
      }
    },
    Party: {
      scheme: "Convive",
      seed: 359796,
      paletteScale: 0,
      paletteOffset: -0.8043,
      unify: 0,
      secondPalette: false,
      switchTime: 20,
      scheme2: "Chromatic",
      seed2: 134132,
      speed: 0.4565,
      count: 3e3,
      flowScale: 0.0474,
      flowSpeed: 10,
      evolve: 0.2576,
      drift: 0,
      steer: 10,
      spawnRadius: 4,
      lifeMin: 6,
      lifeMax: 14,
      size: 1.2,
      stretch: 0,
      spread: 0.35,
      shimmer: 0.015,
      gloss: 1,
      lines: 0.55,
      ao: 1,
      aoRadius: 0.9,
      fog: 140,
      shape: "sphere",
      shapeSize: 12,
      cling: 0,
      dark: false,
      camera: {
        position: [8.9851, 21.3927, 59.8135],
        target: [0.0311, 0.6727, -0.358]
      }
    },
    "Traffic jam": {
      scheme: "Chromatic",
      seed: 883455,
      paletteScale: 1,
      paletteOffset: 0.4783,
      unify: 0,
      secondPalette: true,
      switchTime: 10,
      scheme2: "Checkmate",
      seed2: 138308,
      speed: 0.7174,
      count: 1e5,
      flowScale: 0.2422,
      flowSpeed: 3.2,
      evolve: 0,
      drift: 0.5,
      steer: 10,
      spawnRadius: 1.8,
      lifeMin: 3.2065,
      lifeMax: 6.3587,
      size: 0.3,
      stretch: 1,
      spread: 0.35,
      shimmer: 0.015,
      gloss: 1,
      uniformity: 0,
      nearFade: 0,
      fov: 35,
      dof: true,
      focus: -10,
      aperture: 2,
      maxBlur: 20,
      lines: 0.55,
      ao: 1,
      aoRadius: 0.9,
      fog: 140,
      shape: "sphere",
      shapeSize: 19.3043,
      cling: 0,
      dark: true,
      camera: {
        position: [-20.2538, 44.5969, 54.9597],
        target: [-0.956, 2.0635, 1.2084]
      }
    },
    Construct: {
      scheme: "Halcyon",
      seed: 730033,
      paletteScale: 1,
      paletteOffset: 0,
      unify: 0,
      secondPalette: false,
      switchTime: 20,
      scheme2: "Chromatic",
      seed2: 356556,
      speed: 1,
      count: 1e5,
      flowScale: 0.085,
      flowSpeed: 3.2,
      evolve: 0.035,
      drift: 0.5,
      steer: 4,
      spawnRadius: 1.8,
      lifeMin: 6,
      lifeMax: 14,
      size: 0.3,
      stretch: 1,
      spread: 0.35,
      shimmer: 0.015,
      gloss: 1,
      lines: 0.55,
      ao: 1,
      aoRadius: 0.4152,
      fog: 20,
      shape: "slab",
      shapeSize: 12,
      cling: 0,
      dark: true,
      nearFade: 10,
      camera: {
        position: [29.2145, -11.6937, 10.9822],
        target: [0.9215, -2.9752, -3.5733]
      }
    },
    "Assembly line": {
      scheme: "Peach pit",
      seed: 899561,
      paletteScale: 1,
      paletteOffset: 0,
      unify: 0,
      secondPalette: false,
      switchTime: 20,
      scheme2: "Coral reef",
      seed2: 498231,
      speed: 0.4239,
      count: 39e3,
      flowScale: 0.085,
      flowSpeed: 3.2,
      evolve: 0.035,
      drift: 0.5,
      steer: 4,
      spawnRadius: 1.8,
      lifeMin: 6,
      lifeMax: 14,
      size: 0.3,
      stretch: 0,
      spread: 0.35,
      shimmer: 0.015,
      gloss: 1,
      uniformity: 1,
      fov: 90,
      lines: 0.55,
      ao: 1.5,
      aoRadius: 0.9,
      fog: 140,
      shape: "sphere",
      shapeSize: 12,
      cling: 0.5109,
      dark: true,
      nearFade: 1,
      camera: {
        position: [9.3835, -5.9939, 6.5114],
        target: [0.495, -0.693, -0.0939]
      }
    },
    Macros: {
      scheme: "Silver dream",
      seed: 140173,
      paletteScale: 1,
      paletteOffset: 0,
      unify: 0,
      secondPalette: false,
      switchTime: 20,
      scheme2: "Neon sunset",
      seed2: 663128,
      speed: 1,
      count: 56e3,
      flowScale: 0.1052,
      flowSpeed: 3.2,
      evolve: 0.035,
      drift: 0.5,
      steer: 4,
      spawnRadius: 1.8,
      lifeMin: 6,
      lifeMax: 30,
      size: 0.3125,
      stretch: 1,
      spread: 0.35,
      shimmer: 0.015,
      gloss: 1,
      uniformity: 1,
      fov: 56.9565,
      lines: 1,
      ao: 0,
      aoRadius: 0.9,
      fog: 140,
      shape: "torus",
      shapeSize: 12,
      cling: 0,
      dark: false,
      camera: {
        position: [-18.0568, 1.5896, 33.448],
        target: [0.349, 0.8987, -0.3357]
      }
    },
    Schools: {
      scheme: "Peach pit",
      seed: 161301,
      paletteScale: 1.4783,
      paletteOffset: 1,
      unify: 0,
      secondPalette: true,
      switchTime: 20,
      scheme2: "Green dream",
      seed2: 652555,
      speed: 1,
      count: 1e5,
      flowScale: 0.085,
      flowSpeed: 3.2,
      evolve: 0.035,
      drift: 0.5,
      steer: 4,
      spawnRadius: 1.8,
      lifeMin: 6,
      lifeMax: 14,
      size: 0.2875,
      stretch: 0.1304,
      spread: 4,
      shimmer: 0.2,
      gloss: 0,
      uniformity: 0.7609,
      fov: 35,
      lines: 0.3478,
      ao: 1.5,
      aoRadius: 3,
      fog: 140,
      shape: "slab",
      shapeSize: 24,
      cling: 0.4022,
      dark: true,
      dof: true,
      focus: -15,
      aperture: 0.7826,
      maxBlur: 20.2283,
      camera: {
        position: [0, 0, 36.5545],
        target: [0, 0, 0]
      }
    },
    Clavier: {
      scheme: "Checkmate",
      seed: 44074,
      paletteScale: 1,
      paletteOffset: 0,
      unify: 0,
      secondPalette: false,
      switchTime: 20,
      scheme2: "Green dream",
      seed2: 454827,
      speed: 1,
      count: 41e3,
      flowScale: 0.085,
      flowSpeed: 3.2,
      evolve: 0.035,
      drift: 0.5,
      steer: 4,
      spawnRadius: 1,
      lifeMin: 1,
      lifeMax: 10,
      size: 0.375,
      stretch: 1.913,
      spread: 0.35,
      shimmer: 0.015,
      gloss: 1,
      uniformity: 1,
      fov: 90,
      lines: 0.55,
      ao: 1.5,
      aoRadius: 3,
      fog: 20,
      shape: "slab",
      shapeSize: 48,
      cling: 0,
      dark: false,
      dof: true,
      focus: -7.3913,
      aperture: 2.6087,
      maxBlur: 10,
      nearFade: 5,
      camera: {
        position: [16.9365, -11.6922, 14.1385],
        target: [7.0352, 0.6556, 4.0578]
      }
    },
    Riot: {
      scheme: "Convive",
      seed: 394234,
      paletteScale: 1,
      paletteOffset: 0,
      unify: 0,
      secondPalette: false,
      switchTime: 20,
      scheme2: "Halcyon",
      seed2: 889255,
      speed: 0.5543,
      count: 1e5,
      flowScale: 0.0657,
      flowSpeed: 5.5435,
      evolve: 0.035,
      drift: 0.5,
      steer: 4,
      spawnRadius: 0.1,
      lifeMin: 6,
      lifeMax: 14,
      size: 0.3,
      stretch: 1,
      spread: 0.35,
      shimmer: 0.015,
      gloss: 1,
      uniformity: 0,
      nearFade: 0,
      fov: 10,
      lines: 1,
      ao: 1.5,
      aoRadius: 0.9,
      fog: 140,
      shape: "slab",
      shapeSize: 48,
      cling: 0,
      dark: true,
      dof: true,
      focus: 0,
      aperture: 2.5,
      maxBlur: 12,
      camera: {
        position: [-26.7555, -18.9638, 136.1048],
        target: [0, 0, 0]
      }
    },
    Noir: {
      scheme: "Checkmate",
      seed: 793469,
      paletteScale: 1,
      paletteOffset: 0,
      unify: 0,
      secondPalette: false,
      switchTime: 20,
      scheme2: "Sunset",
      seed2: 746035,
      speed: 0.7174,
      count: 7e4,
      flowScale: 0.0596,
      flowSpeed: 3.2,
      evolve: 0.0783,
      drift: -0.0652,
      steer: 3.0761,
      spawnRadius: 0.7783,
      lifeMin: 1,
      lifeMax: 30,
      size: 0.3,
      stretch: 1,
      spread: 0.35,
      shimmer: 0.015,
      gloss: 1,
      uniformity: 0,
      nearFade: 2.1739,
      fov: 56.087,
      lines: 0.55,
      ao: 1,
      aoRadius: 0.9,
      fog: 140,
      shape: "sphere",
      shapeSize: 35.087,
      cling: 0,
      dark: true,
      camera: {
        position: [1.5081, -13.7137, 77.6862],
        target: [0, 0, 0]
      }
    }
  };

  // node_modules/tweakpane/dist/tweakpane.js
  function forceCast(v3) {
    return v3;
  }
  function isEmpty(value) {
    return value === null || value === void 0;
  }
  function isObject$1(value) {
    return value !== null && typeof value === "object";
  }
  function isRecord(value) {
    return value !== null && typeof value === "object";
  }
  function deepEqualsArray(a1, a2) {
    if (a1.length !== a2.length) {
      return false;
    }
    for (let i2 = 0; i2 < a1.length; i2++) {
      if (a1[i2] !== a2[i2]) {
        return false;
      }
    }
    return true;
  }
  function deepMerge(r1, r22) {
    const keys = Array.from(/* @__PURE__ */ new Set([...Object.keys(r1), ...Object.keys(r22)]));
    return keys.reduce((result, key) => {
      const v1 = r1[key];
      const v22 = r22[key];
      return isRecord(v1) && isRecord(v22) ? Object.assign(Object.assign({}, result), { [key]: deepMerge(v1, v22) }) : Object.assign(Object.assign({}, result), { [key]: key in r22 ? v22 : v1 });
    }, {});
  }
  function isBinding(value) {
    if (!isObject$1(value)) {
      return false;
    }
    return "target" in value;
  }
  var CREATE_MESSAGE_MAP = {
    alreadydisposed: () => "View has been already disposed",
    invalidparams: (context) => `Invalid parameters for '${context.name}'`,
    nomatchingcontroller: (context) => `No matching controller for '${context.key}'`,
    nomatchingview: (context) => `No matching view for '${JSON.stringify(context.params)}'`,
    notbindable: () => `Value is not bindable`,
    notcompatible: (context) => `Not compatible with  plugin '${context.id}'`,
    propertynotfound: (context) => `Property '${context.name}' not found`,
    shouldneverhappen: () => "This error should never happen"
  };
  var TpError = class _TpError {
    static alreadyDisposed() {
      return new _TpError({ type: "alreadydisposed" });
    }
    static notBindable() {
      return new _TpError({
        type: "notbindable"
      });
    }
    static notCompatible(bundleId, id) {
      return new _TpError({
        type: "notcompatible",
        context: {
          id: `${bundleId}.${id}`
        }
      });
    }
    static propertyNotFound(name) {
      return new _TpError({
        type: "propertynotfound",
        context: {
          name
        }
      });
    }
    static shouldNeverHappen() {
      return new _TpError({ type: "shouldneverhappen" });
    }
    constructor(config) {
      var _a;
      this.message = (_a = CREATE_MESSAGE_MAP[config.type](forceCast(config.context))) !== null && _a !== void 0 ? _a : "Unexpected error";
      this.name = this.constructor.name;
      this.stack = new Error(this.message).stack;
      this.type = config.type;
    }
    toString() {
      return this.message;
    }
  };
  var BindingTarget = class _BindingTarget {
    constructor(obj, key) {
      this.obj_ = obj;
      this.key = key;
    }
    static isBindable(obj) {
      if (obj === null) {
        return false;
      }
      if (typeof obj !== "object" && typeof obj !== "function") {
        return false;
      }
      return true;
    }
    read() {
      return this.obj_[this.key];
    }
    write(value) {
      this.obj_[this.key] = value;
    }
    writeProperty(name, value) {
      const valueObj = this.read();
      if (!_BindingTarget.isBindable(valueObj)) {
        throw TpError.notBindable();
      }
      if (!(name in valueObj)) {
        throw TpError.propertyNotFound(name);
      }
      valueObj[name] = value;
    }
  };
  var Emitter = class {
    constructor() {
      this.observers_ = {};
    }
    on(eventName, handler, opt_options) {
      var _a;
      let observers = this.observers_[eventName];
      if (!observers) {
        observers = this.observers_[eventName] = [];
      }
      observers.push({
        handler,
        key: (_a = opt_options === null || opt_options === void 0 ? void 0 : opt_options.key) !== null && _a !== void 0 ? _a : handler
      });
      return this;
    }
    off(eventName, key) {
      const observers = this.observers_[eventName];
      if (observers) {
        this.observers_[eventName] = observers.filter((observer) => {
          return observer.key !== key;
        });
      }
      return this;
    }
    emit(eventName, event) {
      const observers = this.observers_[eventName];
      if (!observers) {
        return;
      }
      observers.forEach((observer) => {
        observer.handler(event);
      });
    }
  };
  var ComplexValue = class {
    constructor(initialValue, config) {
      var _a;
      this.constraint_ = config === null || config === void 0 ? void 0 : config.constraint;
      this.equals_ = (_a = config === null || config === void 0 ? void 0 : config.equals) !== null && _a !== void 0 ? _a : ((v1, v22) => v1 === v22);
      this.emitter = new Emitter();
      this.rawValue_ = initialValue;
    }
    get constraint() {
      return this.constraint_;
    }
    get rawValue() {
      return this.rawValue_;
    }
    set rawValue(rawValue) {
      this.setRawValue(rawValue, {
        forceEmit: false,
        last: true
      });
    }
    setRawValue(rawValue, options) {
      const opts = options !== null && options !== void 0 ? options : {
        forceEmit: false,
        last: true
      };
      const constrainedValue = this.constraint_ ? this.constraint_.constrain(rawValue) : rawValue;
      const prevValue = this.rawValue_;
      const changed = !this.equals_(prevValue, constrainedValue);
      if (!changed && !opts.forceEmit) {
        return;
      }
      this.emitter.emit("beforechange", {
        sender: this
      });
      this.rawValue_ = constrainedValue;
      this.emitter.emit("change", {
        options: opts,
        previousRawValue: prevValue,
        rawValue: constrainedValue,
        sender: this
      });
    }
  };
  var PrimitiveValue = class {
    constructor(initialValue) {
      this.emitter = new Emitter();
      this.value_ = initialValue;
    }
    get rawValue() {
      return this.value_;
    }
    set rawValue(value) {
      this.setRawValue(value, {
        forceEmit: false,
        last: true
      });
    }
    setRawValue(value, options) {
      const opts = options !== null && options !== void 0 ? options : {
        forceEmit: false,
        last: true
      };
      const prevValue = this.value_;
      if (prevValue === value && !opts.forceEmit) {
        return;
      }
      this.emitter.emit("beforechange", {
        sender: this
      });
      this.value_ = value;
      this.emitter.emit("change", {
        options: opts,
        previousRawValue: prevValue,
        rawValue: this.value_,
        sender: this
      });
    }
  };
  var ReadonlyPrimitiveValue = class {
    constructor(value) {
      this.emitter = new Emitter();
      this.onValueBeforeChange_ = this.onValueBeforeChange_.bind(this);
      this.onValueChange_ = this.onValueChange_.bind(this);
      this.value_ = value;
      this.value_.emitter.on("beforechange", this.onValueBeforeChange_);
      this.value_.emitter.on("change", this.onValueChange_);
    }
    get rawValue() {
      return this.value_.rawValue;
    }
    onValueBeforeChange_(ev) {
      this.emitter.emit("beforechange", Object.assign(Object.assign({}, ev), { sender: this }));
    }
    onValueChange_(ev) {
      this.emitter.emit("change", Object.assign(Object.assign({}, ev), { sender: this }));
    }
  };
  function createValue(initialValue, config) {
    const constraint = config === null || config === void 0 ? void 0 : config.constraint;
    const equals = config === null || config === void 0 ? void 0 : config.equals;
    if (!constraint && !equals) {
      return new PrimitiveValue(initialValue);
    }
    return new ComplexValue(initialValue, config);
  }
  function createReadonlyValue(value) {
    return [
      new ReadonlyPrimitiveValue(value),
      (rawValue, options) => {
        value.setRawValue(rawValue, options);
      }
    ];
  }
  var ValueMap = class _ValueMap {
    constructor(valueMap) {
      this.emitter = new Emitter();
      this.valMap_ = valueMap;
      for (const key in this.valMap_) {
        const v3 = this.valMap_[key];
        v3.emitter.on("change", () => {
          this.emitter.emit("change", {
            key,
            sender: this
          });
        });
      }
    }
    static createCore(initialValue) {
      const keys = Object.keys(initialValue);
      return keys.reduce((o3, key) => {
        return Object.assign(o3, {
          [key]: createValue(initialValue[key])
        });
      }, {});
    }
    static fromObject(initialValue) {
      const core = this.createCore(initialValue);
      return new _ValueMap(core);
    }
    get(key) {
      return this.valMap_[key].rawValue;
    }
    set(key, value) {
      this.valMap_[key].rawValue = value;
    }
    value(key) {
      return this.valMap_[key];
    }
  };
  var DefiniteRangeConstraint = class {
    constructor(config) {
      this.values = ValueMap.fromObject({
        max: config.max,
        min: config.min
      });
    }
    constrain(value) {
      const max = this.values.get("max");
      const min = this.values.get("min");
      return Math.min(Math.max(value, min), max);
    }
  };
  var RangeConstraint = class {
    constructor(config) {
      this.values = ValueMap.fromObject({
        max: config.max,
        min: config.min
      });
    }
    constrain(value) {
      const max = this.values.get("max");
      const min = this.values.get("min");
      let result = value;
      if (!isEmpty(min)) {
        result = Math.max(result, min);
      }
      if (!isEmpty(max)) {
        result = Math.min(result, max);
      }
      return result;
    }
  };
  var StepConstraint = class {
    constructor(step2, origin = 0) {
      this.step = step2;
      this.origin = origin;
    }
    constrain(value) {
      const o3 = this.origin % this.step;
      const r4 = Math.round((value - o3) / this.step);
      return o3 + r4 * this.step;
    }
  };
  var NumberLiteralNode = class {
    constructor(text) {
      this.text = text;
    }
    evaluate() {
      return Number(this.text);
    }
    toString() {
      return this.text;
    }
  };
  var BINARY_OPERATION_MAP = {
    "**": (v1, v22) => Math.pow(v1, v22),
    "*": (v1, v22) => v1 * v22,
    "/": (v1, v22) => v1 / v22,
    "%": (v1, v22) => v1 % v22,
    "+": (v1, v22) => v1 + v22,
    "-": (v1, v22) => v1 - v22,
    "<<": (v1, v22) => v1 << v22,
    ">>": (v1, v22) => v1 >> v22,
    ">>>": (v1, v22) => v1 >>> v22,
    "&": (v1, v22) => v1 & v22,
    "^": (v1, v22) => v1 ^ v22,
    "|": (v1, v22) => v1 | v22
  };
  var BinaryOperationNode = class {
    constructor(operator, left, right) {
      this.left = left;
      this.operator = operator;
      this.right = right;
    }
    evaluate() {
      const op = BINARY_OPERATION_MAP[this.operator];
      if (!op) {
        throw new Error(`unexpected binary operator: '${this.operator}`);
      }
      return op(this.left.evaluate(), this.right.evaluate());
    }
    toString() {
      return [
        "b(",
        this.left.toString(),
        this.operator,
        this.right.toString(),
        ")"
      ].join(" ");
    }
  };
  var UNARY_OPERATION_MAP = {
    "+": (v3) => v3,
    "-": (v3) => -v3,
    "~": (v3) => ~v3
  };
  var UnaryOperationNode = class {
    constructor(operator, expr) {
      this.operator = operator;
      this.expression = expr;
    }
    evaluate() {
      const op = UNARY_OPERATION_MAP[this.operator];
      if (!op) {
        throw new Error(`unexpected unary operator: '${this.operator}`);
      }
      return op(this.expression.evaluate());
    }
    toString() {
      return ["u(", this.operator, this.expression.toString(), ")"].join(" ");
    }
  };
  function combineReader(parsers) {
    return (text, cursor) => {
      for (let i2 = 0; i2 < parsers.length; i2++) {
        const result = parsers[i2](text, cursor);
        if (result !== "") {
          return result;
        }
      }
      return "";
    };
  }
  function readWhitespace(text, cursor) {
    var _a;
    const m3 = text.substr(cursor).match(/^\s+/);
    return (_a = m3 && m3[0]) !== null && _a !== void 0 ? _a : "";
  }
  function readNonZeroDigit(text, cursor) {
    const ch = text.substr(cursor, 1);
    return ch.match(/^[1-9]$/) ? ch : "";
  }
  function readDecimalDigits(text, cursor) {
    var _a;
    const m3 = text.substr(cursor).match(/^[0-9]+/);
    return (_a = m3 && m3[0]) !== null && _a !== void 0 ? _a : "";
  }
  function readSignedInteger(text, cursor) {
    const ds = readDecimalDigits(text, cursor);
    if (ds !== "") {
      return ds;
    }
    const sign = text.substr(cursor, 1);
    cursor += 1;
    if (sign !== "-" && sign !== "+") {
      return "";
    }
    const sds = readDecimalDigits(text, cursor);
    if (sds === "") {
      return "";
    }
    return sign + sds;
  }
  function readExponentPart(text, cursor) {
    const e11 = text.substr(cursor, 1);
    cursor += 1;
    if (e11.toLowerCase() !== "e") {
      return "";
    }
    const si = readSignedInteger(text, cursor);
    if (si === "") {
      return "";
    }
    return e11 + si;
  }
  function readDecimalIntegerLiteral(text, cursor) {
    const ch = text.substr(cursor, 1);
    if (ch === "0") {
      return ch;
    }
    const nzd = readNonZeroDigit(text, cursor);
    cursor += nzd.length;
    if (nzd === "") {
      return "";
    }
    return nzd + readDecimalDigits(text, cursor);
  }
  function readDecimalLiteral1(text, cursor) {
    const dil = readDecimalIntegerLiteral(text, cursor);
    cursor += dil.length;
    if (dil === "") {
      return "";
    }
    const dot = text.substr(cursor, 1);
    cursor += dot.length;
    if (dot !== ".") {
      return "";
    }
    const dds = readDecimalDigits(text, cursor);
    cursor += dds.length;
    return dil + dot + dds + readExponentPart(text, cursor);
  }
  function readDecimalLiteral2(text, cursor) {
    const dot = text.substr(cursor, 1);
    cursor += dot.length;
    if (dot !== ".") {
      return "";
    }
    const dds = readDecimalDigits(text, cursor);
    cursor += dds.length;
    if (dds === "") {
      return "";
    }
    return dot + dds + readExponentPart(text, cursor);
  }
  function readDecimalLiteral3(text, cursor) {
    const dil = readDecimalIntegerLiteral(text, cursor);
    cursor += dil.length;
    if (dil === "") {
      return "";
    }
    return dil + readExponentPart(text, cursor);
  }
  var readDecimalLiteral = combineReader([
    readDecimalLiteral1,
    readDecimalLiteral2,
    readDecimalLiteral3
  ]);
  function parseBinaryDigits(text, cursor) {
    var _a;
    const m3 = text.substr(cursor).match(/^[01]+/);
    return (_a = m3 && m3[0]) !== null && _a !== void 0 ? _a : "";
  }
  function readBinaryIntegerLiteral(text, cursor) {
    const prefix = text.substr(cursor, 2);
    cursor += prefix.length;
    if (prefix.toLowerCase() !== "0b") {
      return "";
    }
    const bds = parseBinaryDigits(text, cursor);
    if (bds === "") {
      return "";
    }
    return prefix + bds;
  }
  function readOctalDigits(text, cursor) {
    var _a;
    const m3 = text.substr(cursor).match(/^[0-7]+/);
    return (_a = m3 && m3[0]) !== null && _a !== void 0 ? _a : "";
  }
  function readOctalIntegerLiteral(text, cursor) {
    const prefix = text.substr(cursor, 2);
    cursor += prefix.length;
    if (prefix.toLowerCase() !== "0o") {
      return "";
    }
    const ods = readOctalDigits(text, cursor);
    if (ods === "") {
      return "";
    }
    return prefix + ods;
  }
  function readHexDigits(text, cursor) {
    var _a;
    const m3 = text.substr(cursor).match(/^[0-9a-f]+/i);
    return (_a = m3 && m3[0]) !== null && _a !== void 0 ? _a : "";
  }
  function readHexIntegerLiteral(text, cursor) {
    const prefix = text.substr(cursor, 2);
    cursor += prefix.length;
    if (prefix.toLowerCase() !== "0x") {
      return "";
    }
    const hds = readHexDigits(text, cursor);
    if (hds === "") {
      return "";
    }
    return prefix + hds;
  }
  var readNonDecimalIntegerLiteral = combineReader([
    readBinaryIntegerLiteral,
    readOctalIntegerLiteral,
    readHexIntegerLiteral
  ]);
  var readNumericLiteral = combineReader([
    readNonDecimalIntegerLiteral,
    readDecimalLiteral
  ]);
  function parseLiteral(text, cursor) {
    const num = readNumericLiteral(text, cursor);
    cursor += num.length;
    if (num === "") {
      return null;
    }
    return {
      evaluable: new NumberLiteralNode(num),
      cursor
    };
  }
  function parseParenthesizedExpression(text, cursor) {
    const op = text.substr(cursor, 1);
    cursor += op.length;
    if (op !== "(") {
      return null;
    }
    const expr = parseExpression(text, cursor);
    if (!expr) {
      return null;
    }
    cursor = expr.cursor;
    cursor += readWhitespace(text, cursor).length;
    const cl = text.substr(cursor, 1);
    cursor += cl.length;
    if (cl !== ")") {
      return null;
    }
    return {
      evaluable: expr.evaluable,
      cursor
    };
  }
  function parsePrimaryExpression(text, cursor) {
    var _a;
    return (_a = parseLiteral(text, cursor)) !== null && _a !== void 0 ? _a : parseParenthesizedExpression(text, cursor);
  }
  function parseUnaryExpression(text, cursor) {
    const expr = parsePrimaryExpression(text, cursor);
    if (expr) {
      return expr;
    }
    const op = text.substr(cursor, 1);
    cursor += op.length;
    if (op !== "+" && op !== "-" && op !== "~") {
      return null;
    }
    const num = parseUnaryExpression(text, cursor);
    if (!num) {
      return null;
    }
    cursor = num.cursor;
    return {
      cursor,
      evaluable: new UnaryOperationNode(op, num.evaluable)
    };
  }
  function readBinaryOperator(ops, text, cursor) {
    cursor += readWhitespace(text, cursor).length;
    const op = ops.filter((op2) => text.startsWith(op2, cursor))[0];
    if (!op) {
      return null;
    }
    cursor += op.length;
    cursor += readWhitespace(text, cursor).length;
    return {
      cursor,
      operator: op
    };
  }
  function createBinaryOperationExpressionParser(exprParser, ops) {
    return (text, cursor) => {
      const firstExpr = exprParser(text, cursor);
      if (!firstExpr) {
        return null;
      }
      cursor = firstExpr.cursor;
      let expr = firstExpr.evaluable;
      for (; ; ) {
        const op = readBinaryOperator(ops, text, cursor);
        if (!op) {
          break;
        }
        cursor = op.cursor;
        const nextExpr = exprParser(text, cursor);
        if (!nextExpr) {
          return null;
        }
        cursor = nextExpr.cursor;
        expr = new BinaryOperationNode(op.operator, expr, nextExpr.evaluable);
      }
      return expr ? {
        cursor,
        evaluable: expr
      } : null;
    };
  }
  var parseBinaryOperationExpression = [
    ["**"],
    ["*", "/", "%"],
    ["+", "-"],
    ["<<", ">>>", ">>"],
    ["&"],
    ["^"],
    ["|"]
  ].reduce((parser, ops) => {
    return createBinaryOperationExpressionParser(parser, ops);
  }, parseUnaryExpression);
  function parseExpression(text, cursor) {
    cursor += readWhitespace(text, cursor).length;
    return parseBinaryOperationExpression(text, cursor);
  }
  function parseEcmaNumberExpression(text) {
    const expr = parseExpression(text, 0);
    if (!expr) {
      return null;
    }
    const cursor = expr.cursor + readWhitespace(text, expr.cursor).length;
    if (cursor !== text.length) {
      return null;
    }
    return expr.evaluable;
  }
  function parseNumber(text) {
    var _a;
    const r4 = parseEcmaNumberExpression(text);
    return (_a = r4 === null || r4 === void 0 ? void 0 : r4.evaluate()) !== null && _a !== void 0 ? _a : null;
  }
  function numberFromUnknown(value) {
    if (typeof value === "number") {
      return value;
    }
    if (typeof value === "string") {
      const pv = parseNumber(value);
      if (!isEmpty(pv)) {
        return pv;
      }
    }
    return 0;
  }
  function numberToString(value) {
    return String(value);
  }
  function createNumberFormatter(digits) {
    return (value) => {
      return value.toFixed(Math.max(Math.min(digits, 20), 0));
    };
  }
  function mapRange(value, start1, end1, start2, end2) {
    const p3 = (value - start1) / (end1 - start1);
    return start2 + p3 * (end2 - start2);
  }
  function getDecimalDigits(value) {
    const text = String(value.toFixed(10));
    const frac = text.split(".")[1];
    return frac.replace(/0+$/, "").length;
  }
  function constrainRange(value, min, max) {
    return Math.min(Math.max(value, min), max);
  }
  function loopRange(value, max) {
    return (value % max + max) % max;
  }
  function getSuitableDecimalDigits(params2, rawValue) {
    return !isEmpty(params2.step) ? getDecimalDigits(params2.step) : Math.max(getDecimalDigits(rawValue), 2);
  }
  function getSuitableKeyScale(params2) {
    var _a;
    return (_a = params2.step) !== null && _a !== void 0 ? _a : 1;
  }
  function getSuitablePointerScale(params2, rawValue) {
    var _a;
    const base = Math.abs((_a = params2.step) !== null && _a !== void 0 ? _a : rawValue);
    return base === 0 ? 0.1 : Math.pow(10, Math.floor(Math.log10(base)) - 1);
  }
  function createStepConstraint(params2, initialValue) {
    if (!isEmpty(params2.step)) {
      return new StepConstraint(params2.step, initialValue);
    }
    return null;
  }
  function createRangeConstraint(params2) {
    if (!isEmpty(params2.max) && !isEmpty(params2.min)) {
      return new DefiniteRangeConstraint({
        max: params2.max,
        min: params2.min
      });
    }
    if (!isEmpty(params2.max) || !isEmpty(params2.min)) {
      return new RangeConstraint({
        max: params2.max,
        min: params2.min
      });
    }
    return null;
  }
  function createNumberTextPropsObject(params2, initialValue) {
    var _a, _b, _c;
    return {
      formatter: (_a = params2.format) !== null && _a !== void 0 ? _a : createNumberFormatter(getSuitableDecimalDigits(params2, initialValue)),
      keyScale: (_b = params2.keyScale) !== null && _b !== void 0 ? _b : getSuitableKeyScale(params2),
      pointerScale: (_c = params2.pointerScale) !== null && _c !== void 0 ? _c : getSuitablePointerScale(params2, initialValue)
    };
  }
  function createNumberTextInputParamsParser(p3) {
    return {
      format: p3.optional.function,
      keyScale: p3.optional.number,
      max: p3.optional.number,
      min: p3.optional.number,
      pointerScale: p3.optional.number,
      step: p3.optional.number
    };
  }
  function createPointAxis(config) {
    return {
      constraint: config.constraint,
      textProps: ValueMap.fromObject(createNumberTextPropsObject(config.params, config.initialValue))
    };
  }
  var BladeApi = class {
    constructor(controller) {
      this.controller = controller;
    }
    get element() {
      return this.controller.view.element;
    }
    get disabled() {
      return this.controller.viewProps.get("disabled");
    }
    set disabled(disabled) {
      this.controller.viewProps.set("disabled", disabled);
    }
    get hidden() {
      return this.controller.viewProps.get("hidden");
    }
    set hidden(hidden) {
      this.controller.viewProps.set("hidden", hidden);
    }
    dispose() {
      this.controller.viewProps.set("disposed", true);
    }
    importState(state) {
      return this.controller.importState(state);
    }
    exportState() {
      return this.controller.exportState();
    }
  };
  var TpEvent = class {
    constructor(target) {
      this.target = target;
    }
  };
  var TpChangeEvent = class extends TpEvent {
    constructor(target, value, last2) {
      super(target);
      this.value = value;
      this.last = last2 !== null && last2 !== void 0 ? last2 : true;
    }
  };
  var TpFoldEvent = class extends TpEvent {
    constructor(target, expanded) {
      super(target);
      this.expanded = expanded;
    }
  };
  var TpTabSelectEvent = class extends TpEvent {
    constructor(target, index) {
      super(target);
      this.index = index;
    }
  };
  var TpMouseEvent = class extends TpEvent {
    constructor(target, nativeEvent) {
      super(target);
      this.native = nativeEvent;
    }
  };
  var BindingApi = class extends BladeApi {
    constructor(controller) {
      super(controller);
      this.onValueChange_ = this.onValueChange_.bind(this);
      this.emitter_ = new Emitter();
      this.controller.value.emitter.on("change", this.onValueChange_);
    }
    get label() {
      return this.controller.labelController.props.get("label");
    }
    set label(label) {
      this.controller.labelController.props.set("label", label);
    }
    get key() {
      return this.controller.value.binding.target.key;
    }
    get tag() {
      return this.controller.tag;
    }
    set tag(tag) {
      this.controller.tag = tag;
    }
    on(eventName, handler) {
      const bh = handler.bind(this);
      this.emitter_.on(eventName, (ev) => {
        bh(ev);
      }, {
        key: handler
      });
      return this;
    }
    off(eventName, handler) {
      this.emitter_.off(eventName, handler);
      return this;
    }
    refresh() {
      this.controller.value.fetch();
    }
    onValueChange_(ev) {
      const value = this.controller.value;
      this.emitter_.emit("change", new TpChangeEvent(this, forceCast(value.binding.target.read()), ev.options.last));
    }
  };
  var InputBindingValue = class {
    constructor(value, binding) {
      this.onValueBeforeChange_ = this.onValueBeforeChange_.bind(this);
      this.onValueChange_ = this.onValueChange_.bind(this);
      this.binding = binding;
      this.value_ = value;
      this.value_.emitter.on("beforechange", this.onValueBeforeChange_);
      this.value_.emitter.on("change", this.onValueChange_);
      this.emitter = new Emitter();
    }
    get rawValue() {
      return this.value_.rawValue;
    }
    set rawValue(rawValue) {
      this.value_.rawValue = rawValue;
    }
    setRawValue(rawValue, options) {
      this.value_.setRawValue(rawValue, options);
    }
    fetch() {
      this.value_.rawValue = this.binding.read();
    }
    push() {
      this.binding.write(this.value_.rawValue);
    }
    onValueBeforeChange_(ev) {
      this.emitter.emit("beforechange", Object.assign(Object.assign({}, ev), { sender: this }));
    }
    onValueChange_(ev) {
      this.push();
      this.emitter.emit("change", Object.assign(Object.assign({}, ev), { sender: this }));
    }
  };
  function isInputBindingValue(v3) {
    if (!("binding" in v3)) {
      return false;
    }
    const b3 = v3["binding"];
    return isBinding(b3) && "read" in b3 && "write" in b3;
  }
  function parseObject(value, keyToParserMap) {
    const keys = Object.keys(keyToParserMap);
    const result = keys.reduce((tmp, key) => {
      if (tmp === void 0) {
        return void 0;
      }
      const parser = keyToParserMap[key];
      const result2 = parser(value[key]);
      return result2.succeeded ? Object.assign(Object.assign({}, tmp), { [key]: result2.value }) : void 0;
    }, {});
    return forceCast(result);
  }
  function parseArray(value, parseItem) {
    return value.reduce((tmp, item) => {
      if (tmp === void 0) {
        return void 0;
      }
      const result = parseItem(item);
      if (!result.succeeded || result.value === void 0) {
        return void 0;
      }
      return [...tmp, result.value];
    }, []);
  }
  function isObject(value) {
    if (value === null) {
      return false;
    }
    return typeof value === "object";
  }
  function createMicroParserBuilder(parse) {
    return (optional) => (v3) => {
      if (!optional && v3 === void 0) {
        return {
          succeeded: false,
          value: void 0
        };
      }
      if (optional && v3 === void 0) {
        return {
          succeeded: true,
          value: void 0
        };
      }
      const result = parse(v3);
      return result !== void 0 ? {
        succeeded: true,
        value: result
      } : {
        succeeded: false,
        value: void 0
      };
    };
  }
  function createMicroParserBuilders(optional) {
    return {
      custom: (parse) => createMicroParserBuilder(parse)(optional),
      boolean: createMicroParserBuilder((v3) => typeof v3 === "boolean" ? v3 : void 0)(optional),
      number: createMicroParserBuilder((v3) => typeof v3 === "number" ? v3 : void 0)(optional),
      string: createMicroParserBuilder((v3) => typeof v3 === "string" ? v3 : void 0)(optional),
      function: createMicroParserBuilder((v3) => typeof v3 === "function" ? v3 : void 0)(optional),
      constant: (value) => createMicroParserBuilder((v3) => v3 === value ? value : void 0)(optional),
      raw: createMicroParserBuilder((v3) => v3)(optional),
      object: (keyToParserMap) => createMicroParserBuilder((v3) => {
        if (!isObject(v3)) {
          return void 0;
        }
        return parseObject(v3, keyToParserMap);
      })(optional),
      array: (itemParser) => createMicroParserBuilder((v3) => {
        if (!Array.isArray(v3)) {
          return void 0;
        }
        return parseArray(v3, itemParser);
      })(optional)
    };
  }
  var MicroParsers = {
    optional: createMicroParserBuilders(true),
    required: createMicroParserBuilders(false)
  };
  function parseRecord(value, keyToParserMap) {
    const map = keyToParserMap(MicroParsers);
    const result = MicroParsers.required.object(map)(value);
    return result.succeeded ? result.value : void 0;
  }
  function importBladeState(state, superImport, parser, callback) {
    if (superImport && !superImport(state)) {
      return false;
    }
    const result = parseRecord(state, parser);
    return result ? callback(result) : false;
  }
  function exportBladeState(superExport, thisState) {
    var _a;
    return deepMerge((_a = superExport === null || superExport === void 0 ? void 0 : superExport()) !== null && _a !== void 0 ? _a : {}, thisState);
  }
  function isValueBladeController(bc) {
    return "value" in bc;
  }
  function isBindingValue(v3) {
    if (!isObject$1(v3) || !("binding" in v3)) {
      return false;
    }
    const b3 = v3.binding;
    return isBinding(b3);
  }
  var SVG_NS = "http://www.w3.org/2000/svg";
  function forceReflow(element) {
    element.offsetHeight;
  }
  function disableTransitionTemporarily(element, callback) {
    const t2 = element.style.transition;
    element.style.transition = "none";
    callback();
    element.style.transition = t2;
  }
  function supportsTouch(doc) {
    return doc.ontouchstart !== void 0;
  }
  function getGlobalObject() {
    return globalThis;
  }
  function getWindowDocument() {
    const globalObj = forceCast(getGlobalObject());
    return globalObj.document;
  }
  function getCanvasContext(canvasElement) {
    const win = canvasElement.ownerDocument.defaultView;
    if (!win) {
      return null;
    }
    const isBrowser = "document" in win;
    return isBrowser ? canvasElement.getContext("2d", {
      willReadFrequently: true
    }) : null;
  }
  var ICON_ID_TO_INNER_HTML_MAP = {
    check: '<path d="M2 8l4 4l8 -8"/>',
    dropdown: '<path d="M5 7h6l-3 3 z"/>',
    p2dpad: '<path d="M8 4v8"/><path d="M4 8h8"/><circle cx="12" cy="12" r="1.2"/>'
  };
  function createSvgIconElement(document2, iconId) {
    const elem = document2.createElementNS(SVG_NS, "svg");
    elem.innerHTML = ICON_ID_TO_INNER_HTML_MAP[iconId];
    return elem;
  }
  function insertElementAt(parentElement, element, index) {
    parentElement.insertBefore(element, parentElement.children[index]);
  }
  function removeElement(element) {
    if (element.parentElement) {
      element.parentElement.removeChild(element);
    }
  }
  function removeChildElements(element) {
    while (element.children.length > 0) {
      element.removeChild(element.children[0]);
    }
  }
  function removeChildNodes(element) {
    while (element.childNodes.length > 0) {
      element.removeChild(element.childNodes[0]);
    }
  }
  function findNextTarget(ev) {
    if (ev.relatedTarget) {
      return forceCast(ev.relatedTarget);
    }
    if ("explicitOriginalTarget" in ev) {
      return ev.explicitOriginalTarget;
    }
    return null;
  }
  function bindValue(value, applyValue) {
    value.emitter.on("change", (ev) => {
      applyValue(ev.rawValue);
    });
    applyValue(value.rawValue);
  }
  function bindValueMap(valueMap, key, applyValue) {
    bindValue(valueMap.value(key), applyValue);
  }
  var PREFIX = "tp";
  function ClassName(viewName) {
    const fn = (opt_elementName, opt_modifier) => {
      return [
        PREFIX,
        "-",
        viewName,
        "v",
        opt_elementName ? `_${opt_elementName}` : "",
        opt_modifier ? `-${opt_modifier}` : ""
      ].join("");
    };
    return fn;
  }
  var cn$r = ClassName("lbl");
  function createLabelNode(doc, label) {
    const frag = doc.createDocumentFragment();
    const lineNodes = label.split("\n").map((line) => {
      return doc.createTextNode(line);
    });
    lineNodes.forEach((lineNode, index) => {
      if (index > 0) {
        frag.appendChild(doc.createElement("br"));
      }
      frag.appendChild(lineNode);
    });
    return frag;
  }
  var LabelView = class {
    constructor(doc, config) {
      this.element = doc.createElement("div");
      this.element.classList.add(cn$r());
      config.viewProps.bindClassModifiers(this.element);
      const labelElem = doc.createElement("div");
      labelElem.classList.add(cn$r("l"));
      bindValueMap(config.props, "label", (value) => {
        if (isEmpty(value)) {
          this.element.classList.add(cn$r(void 0, "nol"));
        } else {
          this.element.classList.remove(cn$r(void 0, "nol"));
          removeChildNodes(labelElem);
          labelElem.appendChild(createLabelNode(doc, value));
        }
      });
      this.element.appendChild(labelElem);
      this.labelElement = labelElem;
      const valueElem = doc.createElement("div");
      valueElem.classList.add(cn$r("v"));
      this.element.appendChild(valueElem);
      this.valueElement = valueElem;
    }
  };
  var LabelController = class {
    constructor(doc, config) {
      this.props = config.props;
      this.valueController = config.valueController;
      this.viewProps = config.valueController.viewProps;
      this.view = new LabelView(doc, {
        props: config.props,
        viewProps: this.viewProps
      });
      this.view.valueElement.appendChild(this.valueController.view.element);
    }
    importProps(state) {
      return importBladeState(state, null, (p3) => ({
        label: p3.optional.string
      }), (result) => {
        this.props.set("label", result.label);
        return true;
      });
    }
    exportProps() {
      return exportBladeState(null, {
        label: this.props.get("label")
      });
    }
  };
  function getAllBladePositions() {
    return ["veryfirst", "first", "last", "verylast"];
  }
  var cn$q = ClassName("");
  var POS_TO_CLASS_NAME_MAP = {
    veryfirst: "vfst",
    first: "fst",
    last: "lst",
    verylast: "vlst"
  };
  var BladeController = class {
    constructor(config) {
      this.parent_ = null;
      this.blade = config.blade;
      this.view = config.view;
      this.viewProps = config.viewProps;
      const elem = this.view.element;
      this.blade.value("positions").emitter.on("change", () => {
        getAllBladePositions().forEach((pos) => {
          elem.classList.remove(cn$q(void 0, POS_TO_CLASS_NAME_MAP[pos]));
        });
        this.blade.get("positions").forEach((pos) => {
          elem.classList.add(cn$q(void 0, POS_TO_CLASS_NAME_MAP[pos]));
        });
      });
      this.viewProps.handleDispose(() => {
        removeElement(elem);
      });
    }
    get parent() {
      return this.parent_;
    }
    set parent(parent) {
      this.parent_ = parent;
      this.viewProps.set("parent", this.parent_ ? this.parent_.viewProps : null);
    }
    importState(state) {
      return importBladeState(state, null, (p3) => ({
        disabled: p3.required.boolean,
        hidden: p3.required.boolean
      }), (result) => {
        this.viewProps.importState(result);
        return true;
      });
    }
    exportState() {
      return exportBladeState(null, Object.assign({}, this.viewProps.exportState()));
    }
  };
  var LabeledValueBladeController = class extends BladeController {
    constructor(doc, config) {
      if (config.value !== config.valueController.value) {
        throw TpError.shouldNeverHappen();
      }
      const viewProps = config.valueController.viewProps;
      const lc = new LabelController(doc, {
        blade: config.blade,
        props: config.props,
        valueController: config.valueController
      });
      super(Object.assign(Object.assign({}, config), { view: new LabelView(doc, {
        props: config.props,
        viewProps
      }), viewProps }));
      this.labelController = lc;
      this.value = config.value;
      this.valueController = config.valueController;
      this.view.valueElement.appendChild(this.valueController.view.element);
    }
    importState(state) {
      return importBladeState(state, (s3) => {
        var _a, _b, _c;
        return super.importState(s3) && this.labelController.importProps(s3) && ((_c = (_b = (_a = this.valueController).importProps) === null || _b === void 0 ? void 0 : _b.call(_a, state)) !== null && _c !== void 0 ? _c : true);
      }, (p3) => ({
        value: p3.optional.raw
      }), (result) => {
        if (result.value) {
          this.value.rawValue = result.value;
        }
        return true;
      });
    }
    exportState() {
      var _a, _b, _c;
      return exportBladeState(() => super.exportState(), Object.assign(Object.assign({ value: this.value.rawValue }, this.labelController.exportProps()), (_c = (_b = (_a = this.valueController).exportProps) === null || _b === void 0 ? void 0 : _b.call(_a)) !== null && _c !== void 0 ? _c : {}));
    }
  };
  function excludeValue(state) {
    const result = Object.assign({}, state);
    delete result.value;
    return result;
  }
  var BindingController = class extends LabeledValueBladeController {
    constructor(doc, config) {
      super(doc, config);
      this.tag = config.tag;
    }
    importState(state) {
      return importBladeState(
        state,
        (_s) => super.importState(excludeValue(state)),
        (p3) => ({
          tag: p3.optional.string
        }),
        (result) => {
          this.tag = result.tag;
          return true;
        }
      );
    }
    exportState() {
      return exportBladeState(() => excludeValue(super.exportState()), {
        binding: {
          key: this.value.binding.target.key,
          value: this.value.binding.target.read()
        },
        tag: this.tag
      });
    }
  };
  function isBindingController(bc) {
    return isValueBladeController(bc) && isBindingValue(bc.value);
  }
  var InputBindingController = class extends BindingController {
    importState(state) {
      return importBladeState(state, (s3) => super.importState(s3), (p3) => ({
        binding: p3.required.object({
          value: p3.required.raw
        })
      }), (result) => {
        this.value.binding.inject(result.binding.value);
        this.value.fetch();
        return true;
      });
    }
  };
  function isInputBindingController(bc) {
    return isValueBladeController(bc) && isInputBindingValue(bc.value);
  }
  function fillBuffer(buffer, bufferSize) {
    while (buffer.length < bufferSize) {
      buffer.push(void 0);
    }
  }
  function initializeBuffer(bufferSize) {
    const buffer = [];
    fillBuffer(buffer, bufferSize);
    return buffer;
  }
  function createTrimmedBuffer(buffer) {
    const index = buffer.indexOf(void 0);
    return forceCast(index < 0 ? buffer : buffer.slice(0, index));
  }
  function createPushedBuffer(buffer, newValue) {
    const newBuffer = [...createTrimmedBuffer(buffer), newValue];
    if (newBuffer.length > buffer.length) {
      newBuffer.splice(0, newBuffer.length - buffer.length);
    } else {
      fillBuffer(newBuffer, buffer.length);
    }
    return newBuffer;
  }
  var MonitorBindingValue = class {
    constructor(config) {
      this.emitter = new Emitter();
      this.onTick_ = this.onTick_.bind(this);
      this.onValueBeforeChange_ = this.onValueBeforeChange_.bind(this);
      this.onValueChange_ = this.onValueChange_.bind(this);
      this.binding = config.binding;
      this.value_ = createValue(initializeBuffer(config.bufferSize));
      this.value_.emitter.on("beforechange", this.onValueBeforeChange_);
      this.value_.emitter.on("change", this.onValueChange_);
      this.ticker = config.ticker;
      this.ticker.emitter.on("tick", this.onTick_);
      this.fetch();
    }
    get rawValue() {
      return this.value_.rawValue;
    }
    set rawValue(rawValue) {
      this.value_.rawValue = rawValue;
    }
    setRawValue(rawValue, options) {
      this.value_.setRawValue(rawValue, options);
    }
    fetch() {
      this.value_.rawValue = createPushedBuffer(this.value_.rawValue, this.binding.read());
    }
    onTick_() {
      this.fetch();
    }
    onValueBeforeChange_(ev) {
      this.emitter.emit("beforechange", Object.assign(Object.assign({}, ev), { sender: this }));
    }
    onValueChange_(ev) {
      this.emitter.emit("change", Object.assign(Object.assign({}, ev), { sender: this }));
    }
  };
  function isMonitorBindingValue(v3) {
    if (!("binding" in v3)) {
      return false;
    }
    const b3 = v3["binding"];
    return isBinding(b3) && "read" in b3 && !("write" in b3);
  }
  var MonitorBindingController = class extends BindingController {
    exportState() {
      return exportBladeState(() => super.exportState(), {
        binding: {
          readonly: true
        }
      });
    }
  };
  function isMonitorBindingController(bc) {
    return isValueBladeController(bc) && isMonitorBindingValue(bc.value);
  }
  var ButtonApi = class extends BladeApi {
    get label() {
      return this.controller.labelController.props.get("label");
    }
    set label(label) {
      this.controller.labelController.props.set("label", label);
    }
    get title() {
      var _a;
      return (_a = this.controller.buttonController.props.get("title")) !== null && _a !== void 0 ? _a : "";
    }
    set title(title) {
      this.controller.buttonController.props.set("title", title);
    }
    on(eventName, handler) {
      const bh = handler.bind(this);
      const emitter = this.controller.buttonController.emitter;
      emitter.on(eventName, (ev) => {
        bh(new TpMouseEvent(this, ev.nativeEvent));
      });
      return this;
    }
    off(eventName, handler) {
      const emitter = this.controller.buttonController.emitter;
      emitter.off(eventName, handler);
      return this;
    }
  };
  function applyClass(elem, className, active) {
    if (active) {
      elem.classList.add(className);
    } else {
      elem.classList.remove(className);
    }
  }
  function valueToClassName(elem, className) {
    return (value) => {
      applyClass(elem, className, value);
    };
  }
  function bindValueToTextContent(value, elem) {
    bindValue(value, (text) => {
      elem.textContent = text !== null && text !== void 0 ? text : "";
    });
  }
  var cn$p = ClassName("btn");
  var ButtonView = class {
    constructor(doc, config) {
      this.element = doc.createElement("div");
      this.element.classList.add(cn$p());
      config.viewProps.bindClassModifiers(this.element);
      const buttonElem = doc.createElement("button");
      buttonElem.classList.add(cn$p("b"));
      config.viewProps.bindDisabled(buttonElem);
      this.element.appendChild(buttonElem);
      this.buttonElement = buttonElem;
      const titleElem = doc.createElement("div");
      titleElem.classList.add(cn$p("t"));
      bindValueToTextContent(config.props.value("title"), titleElem);
      this.buttonElement.appendChild(titleElem);
    }
  };
  var ButtonController = class {
    constructor(doc, config) {
      this.emitter = new Emitter();
      this.onClick_ = this.onClick_.bind(this);
      this.props = config.props;
      this.viewProps = config.viewProps;
      this.view = new ButtonView(doc, {
        props: this.props,
        viewProps: this.viewProps
      });
      this.view.buttonElement.addEventListener("click", this.onClick_);
    }
    importProps(state) {
      return importBladeState(state, null, (p3) => ({
        title: p3.optional.string
      }), (result) => {
        this.props.set("title", result.title);
        return true;
      });
    }
    exportProps() {
      return exportBladeState(null, {
        title: this.props.get("title")
      });
    }
    onClick_(ev) {
      this.emitter.emit("click", {
        nativeEvent: ev,
        sender: this
      });
    }
  };
  var ButtonBladeController = class extends BladeController {
    constructor(doc, config) {
      const bc = new ButtonController(doc, {
        props: config.buttonProps,
        viewProps: config.viewProps
      });
      const lc = new LabelController(doc, {
        blade: config.blade,
        props: config.labelProps,
        valueController: bc
      });
      super({
        blade: config.blade,
        view: lc.view,
        viewProps: config.viewProps
      });
      this.buttonController = bc;
      this.labelController = lc;
    }
    importState(state) {
      return importBladeState(state, (s3) => super.importState(s3) && this.buttonController.importProps(s3) && this.labelController.importProps(s3), () => ({}), () => true);
    }
    exportState() {
      return exportBladeState(() => super.exportState(), Object.assign(Object.assign({}, this.buttonController.exportProps()), this.labelController.exportProps()));
    }
  };
  var Semver = class {
    constructor(text) {
      const [core, prerelease] = text.split("-");
      const coreComps = core.split(".");
      this.major = parseInt(coreComps[0], 10);
      this.minor = parseInt(coreComps[1], 10);
      this.patch = parseInt(coreComps[2], 10);
      this.prerelease = prerelease !== null && prerelease !== void 0 ? prerelease : null;
    }
    toString() {
      const core = [this.major, this.minor, this.patch].join(".");
      return this.prerelease !== null ? [core, this.prerelease].join("-") : core;
    }
  };
  var VERSION$1 = new Semver("2.0.5");
  function createPlugin(plugin) {
    return Object.assign({ core: VERSION$1 }, plugin);
  }
  var ButtonBladePlugin = createPlugin({
    id: "button",
    type: "blade",
    accept(params2) {
      const result = parseRecord(params2, (p3) => ({
        title: p3.required.string,
        view: p3.required.constant("button"),
        label: p3.optional.string
      }));
      return result ? { params: result } : null;
    },
    controller(args) {
      return new ButtonBladeController(args.document, {
        blade: args.blade,
        buttonProps: ValueMap.fromObject({
          title: args.params.title
        }),
        labelProps: ValueMap.fromObject({
          label: args.params.label
        }),
        viewProps: args.viewProps
      });
    },
    api(args) {
      if (args.controller instanceof ButtonBladeController) {
        return new ButtonApi(args.controller);
      }
      return null;
    }
  });
  function addButtonAsBlade(api, params2) {
    return api.addBlade(Object.assign(Object.assign({}, params2), { view: "button" }));
  }
  function addFolderAsBlade(api, params2) {
    return api.addBlade(Object.assign(Object.assign({}, params2), { view: "folder" }));
  }
  function addTabAsBlade(api, params2) {
    return api.addBlade(Object.assign(Object.assign({}, params2), { view: "tab" }));
  }
  function isRefreshable(value) {
    if (!isObject$1(value)) {
      return false;
    }
    return "refresh" in value && typeof value.refresh === "function";
  }
  function createBindingTarget(obj, key) {
    if (!BindingTarget.isBindable(obj)) {
      throw TpError.notBindable();
    }
    return new BindingTarget(obj, key);
  }
  var RackApi = class {
    constructor(controller, pool) {
      this.onRackValueChange_ = this.onRackValueChange_.bind(this);
      this.controller_ = controller;
      this.emitter_ = new Emitter();
      this.pool_ = pool;
      const rack = this.controller_.rack;
      rack.emitter.on("valuechange", this.onRackValueChange_);
    }
    get children() {
      return this.controller_.rack.children.map((bc) => this.pool_.createApi(bc));
    }
    addBinding(object, key, opt_params) {
      const params2 = opt_params !== null && opt_params !== void 0 ? opt_params : {};
      const doc = this.controller_.element.ownerDocument;
      const bc = this.pool_.createBinding(doc, createBindingTarget(object, key), params2);
      const api = this.pool_.createBindingApi(bc);
      return this.add(api, params2.index);
    }
    addFolder(params2) {
      return addFolderAsBlade(this, params2);
    }
    addButton(params2) {
      return addButtonAsBlade(this, params2);
    }
    addTab(params2) {
      return addTabAsBlade(this, params2);
    }
    add(api, opt_index) {
      const bc = api.controller;
      this.controller_.rack.add(bc, opt_index);
      return api;
    }
    remove(api) {
      this.controller_.rack.remove(api.controller);
    }
    addBlade(params2) {
      const doc = this.controller_.element.ownerDocument;
      const bc = this.pool_.createBlade(doc, params2);
      const api = this.pool_.createApi(bc);
      return this.add(api, params2.index);
    }
    on(eventName, handler) {
      const bh = handler.bind(this);
      this.emitter_.on(eventName, (ev) => {
        bh(ev);
      }, {
        key: handler
      });
      return this;
    }
    off(eventName, handler) {
      this.emitter_.off(eventName, handler);
      return this;
    }
    refresh() {
      this.children.forEach((c4) => {
        if (isRefreshable(c4)) {
          c4.refresh();
        }
      });
    }
    onRackValueChange_(ev) {
      const bc = ev.bladeController;
      const api = this.pool_.createApi(bc);
      const binding = isBindingValue(bc.value) ? bc.value.binding : null;
      this.emitter_.emit("change", new TpChangeEvent(api, binding ? binding.target.read() : bc.value.rawValue, ev.options.last));
    }
  };
  var ContainerBladeApi = class extends BladeApi {
    constructor(controller, pool) {
      super(controller);
      this.rackApi_ = new RackApi(controller.rackController, pool);
    }
    refresh() {
      this.rackApi_.refresh();
    }
  };
  var ContainerBladeController = class extends BladeController {
    constructor(config) {
      super({
        blade: config.blade,
        view: config.view,
        viewProps: config.rackController.viewProps
      });
      this.rackController = config.rackController;
    }
    importState(state) {
      return importBladeState(state, (s3) => super.importState(s3), (p3) => ({
        children: p3.required.array(p3.required.raw)
      }), (result) => {
        return this.rackController.rack.children.every((c4, index) => {
          return c4.importState(result.children[index]);
        });
      });
    }
    exportState() {
      return exportBladeState(() => super.exportState(), {
        children: this.rackController.rack.children.map((c4) => c4.exportState())
      });
    }
  };
  function isContainerBladeController(bc) {
    return "rackController" in bc;
  }
  var NestedOrderedSet = class {
    constructor(extract) {
      this.emitter = new Emitter();
      this.items_ = [];
      this.cache_ = /* @__PURE__ */ new Set();
      this.onSubListAdd_ = this.onSubListAdd_.bind(this);
      this.onSubListRemove_ = this.onSubListRemove_.bind(this);
      this.extract_ = extract;
    }
    get items() {
      return this.items_;
    }
    allItems() {
      return Array.from(this.cache_);
    }
    find(callback) {
      for (const item of this.allItems()) {
        if (callback(item)) {
          return item;
        }
      }
      return null;
    }
    includes(item) {
      return this.cache_.has(item);
    }
    add(item, opt_index) {
      if (this.includes(item)) {
        throw TpError.shouldNeverHappen();
      }
      const index = opt_index !== void 0 ? opt_index : this.items_.length;
      this.items_.splice(index, 0, item);
      this.cache_.add(item);
      const subList = this.extract_(item);
      if (subList) {
        subList.emitter.on("add", this.onSubListAdd_);
        subList.emitter.on("remove", this.onSubListRemove_);
        subList.allItems().forEach((i2) => {
          this.cache_.add(i2);
        });
      }
      this.emitter.emit("add", {
        index,
        item,
        root: this,
        target: this
      });
    }
    remove(item) {
      const index = this.items_.indexOf(item);
      if (index < 0) {
        return;
      }
      this.items_.splice(index, 1);
      this.cache_.delete(item);
      const subList = this.extract_(item);
      if (subList) {
        subList.allItems().forEach((i2) => {
          this.cache_.delete(i2);
        });
        subList.emitter.off("add", this.onSubListAdd_);
        subList.emitter.off("remove", this.onSubListRemove_);
      }
      this.emitter.emit("remove", {
        index,
        item,
        root: this,
        target: this
      });
    }
    onSubListAdd_(ev) {
      this.cache_.add(ev.item);
      this.emitter.emit("add", {
        index: ev.index,
        item: ev.item,
        root: this,
        target: ev.target
      });
    }
    onSubListRemove_(ev) {
      this.cache_.delete(ev.item);
      this.emitter.emit("remove", {
        index: ev.index,
        item: ev.item,
        root: this,
        target: ev.target
      });
    }
  };
  function findValueBladeController(bcs, v3) {
    for (let i2 = 0; i2 < bcs.length; i2++) {
      const bc = bcs[i2];
      if (isValueBladeController(bc) && bc.value === v3) {
        return bc;
      }
    }
    return null;
  }
  function findSubBladeControllerSet(bc) {
    return isContainerBladeController(bc) ? bc.rackController.rack["bcSet_"] : null;
  }
  var Rack = class {
    constructor(config) {
      var _a, _b;
      this.emitter = new Emitter();
      this.onBladePositionsChange_ = this.onBladePositionsChange_.bind(this);
      this.onSetAdd_ = this.onSetAdd_.bind(this);
      this.onSetRemove_ = this.onSetRemove_.bind(this);
      this.onChildDispose_ = this.onChildDispose_.bind(this);
      this.onChildPositionsChange_ = this.onChildPositionsChange_.bind(this);
      this.onChildValueChange_ = this.onChildValueChange_.bind(this);
      this.onChildViewPropsChange_ = this.onChildViewPropsChange_.bind(this);
      this.onRackLayout_ = this.onRackLayout_.bind(this);
      this.onRackValueChange_ = this.onRackValueChange_.bind(this);
      this.blade_ = (_a = config.blade) !== null && _a !== void 0 ? _a : null;
      (_b = this.blade_) === null || _b === void 0 ? void 0 : _b.value("positions").emitter.on("change", this.onBladePositionsChange_);
      this.viewProps = config.viewProps;
      this.bcSet_ = new NestedOrderedSet(findSubBladeControllerSet);
      this.bcSet_.emitter.on("add", this.onSetAdd_);
      this.bcSet_.emitter.on("remove", this.onSetRemove_);
    }
    get children() {
      return this.bcSet_.items;
    }
    add(bc, opt_index) {
      var _a;
      (_a = bc.parent) === null || _a === void 0 ? void 0 : _a.remove(bc);
      bc.parent = this;
      this.bcSet_.add(bc, opt_index);
    }
    remove(bc) {
      bc.parent = null;
      this.bcSet_.remove(bc);
    }
    find(finder) {
      return this.bcSet_.allItems().filter(finder);
    }
    onSetAdd_(ev) {
      this.updatePositions_();
      const root = ev.target === ev.root;
      this.emitter.emit("add", {
        bladeController: ev.item,
        index: ev.index,
        root,
        sender: this
      });
      if (!root) {
        return;
      }
      const bc = ev.item;
      bc.viewProps.emitter.on("change", this.onChildViewPropsChange_);
      bc.blade.value("positions").emitter.on("change", this.onChildPositionsChange_);
      bc.viewProps.handleDispose(this.onChildDispose_);
      if (isValueBladeController(bc)) {
        bc.value.emitter.on("change", this.onChildValueChange_);
      } else if (isContainerBladeController(bc)) {
        const rack = bc.rackController.rack;
        if (rack) {
          const emitter = rack.emitter;
          emitter.on("layout", this.onRackLayout_);
          emitter.on("valuechange", this.onRackValueChange_);
        }
      }
    }
    onSetRemove_(ev) {
      this.updatePositions_();
      const root = ev.target === ev.root;
      this.emitter.emit("remove", {
        bladeController: ev.item,
        root,
        sender: this
      });
      if (!root) {
        return;
      }
      const bc = ev.item;
      if (isValueBladeController(bc)) {
        bc.value.emitter.off("change", this.onChildValueChange_);
      } else if (isContainerBladeController(bc)) {
        const rack = bc.rackController.rack;
        if (rack) {
          const emitter = rack.emitter;
          emitter.off("layout", this.onRackLayout_);
          emitter.off("valuechange", this.onRackValueChange_);
        }
      }
    }
    updatePositions_() {
      const visibleItems = this.bcSet_.items.filter((bc) => !bc.viewProps.get("hidden"));
      const firstVisibleItem = visibleItems[0];
      const lastVisibleItem = visibleItems[visibleItems.length - 1];
      this.bcSet_.items.forEach((bc) => {
        const ps = [];
        if (bc === firstVisibleItem) {
          ps.push("first");
          if (!this.blade_ || this.blade_.get("positions").includes("veryfirst")) {
            ps.push("veryfirst");
          }
        }
        if (bc === lastVisibleItem) {
          ps.push("last");
          if (!this.blade_ || this.blade_.get("positions").includes("verylast")) {
            ps.push("verylast");
          }
        }
        bc.blade.set("positions", ps);
      });
    }
    onChildPositionsChange_() {
      this.updatePositions_();
      this.emitter.emit("layout", {
        sender: this
      });
    }
    onChildViewPropsChange_(_ev) {
      this.updatePositions_();
      this.emitter.emit("layout", {
        sender: this
      });
    }
    onChildDispose_() {
      const disposedUcs = this.bcSet_.items.filter((bc) => {
        return bc.viewProps.get("disposed");
      });
      disposedUcs.forEach((bc) => {
        this.bcSet_.remove(bc);
      });
    }
    onChildValueChange_(ev) {
      const bc = findValueBladeController(this.find(isValueBladeController), ev.sender);
      if (!bc) {
        throw TpError.alreadyDisposed();
      }
      this.emitter.emit("valuechange", {
        bladeController: bc,
        options: ev.options,
        sender: this
      });
    }
    onRackLayout_(_3) {
      this.updatePositions_();
      this.emitter.emit("layout", {
        sender: this
      });
    }
    onRackValueChange_(ev) {
      this.emitter.emit("valuechange", {
        bladeController: ev.bladeController,
        options: ev.options,
        sender: this
      });
    }
    onBladePositionsChange_() {
      this.updatePositions_();
    }
  };
  var RackController = class {
    constructor(config) {
      this.onRackAdd_ = this.onRackAdd_.bind(this);
      this.onRackRemove_ = this.onRackRemove_.bind(this);
      this.element = config.element;
      this.viewProps = config.viewProps;
      const rack = new Rack({
        blade: config.root ? void 0 : config.blade,
        viewProps: config.viewProps
      });
      rack.emitter.on("add", this.onRackAdd_);
      rack.emitter.on("remove", this.onRackRemove_);
      this.rack = rack;
      this.viewProps.handleDispose(() => {
        for (let i2 = this.rack.children.length - 1; i2 >= 0; i2--) {
          const bc = this.rack.children[i2];
          bc.viewProps.set("disposed", true);
        }
      });
    }
    onRackAdd_(ev) {
      if (!ev.root) {
        return;
      }
      insertElementAt(this.element, ev.bladeController.view.element, ev.index);
    }
    onRackRemove_(ev) {
      if (!ev.root) {
        return;
      }
      removeElement(ev.bladeController.view.element);
    }
  };
  function createBlade() {
    return new ValueMap({
      positions: createValue([], {
        equals: deepEqualsArray
      })
    });
  }
  var Foldable = class _Foldable extends ValueMap {
    constructor(valueMap) {
      super(valueMap);
    }
    static create(expanded) {
      const coreObj = {
        completed: true,
        expanded,
        expandedHeight: null,
        shouldFixHeight: false,
        temporaryExpanded: null
      };
      const core = ValueMap.createCore(coreObj);
      return new _Foldable(core);
    }
    get styleExpanded() {
      var _a;
      return (_a = this.get("temporaryExpanded")) !== null && _a !== void 0 ? _a : this.get("expanded");
    }
    get styleHeight() {
      if (!this.styleExpanded) {
        return "0";
      }
      const exHeight = this.get("expandedHeight");
      if (this.get("shouldFixHeight") && !isEmpty(exHeight)) {
        return `${exHeight}px`;
      }
      return "auto";
    }
    bindExpandedClass(elem, expandedClassName) {
      const onExpand = () => {
        const expanded = this.styleExpanded;
        if (expanded) {
          elem.classList.add(expandedClassName);
        } else {
          elem.classList.remove(expandedClassName);
        }
      };
      bindValueMap(this, "expanded", onExpand);
      bindValueMap(this, "temporaryExpanded", onExpand);
    }
    cleanUpTransition() {
      this.set("shouldFixHeight", false);
      this.set("expandedHeight", null);
      this.set("completed", true);
    }
  };
  function computeExpandedFolderHeight(folder, containerElement) {
    let height = 0;
    disableTransitionTemporarily(containerElement, () => {
      folder.set("expandedHeight", null);
      folder.set("temporaryExpanded", true);
      forceReflow(containerElement);
      height = containerElement.clientHeight;
      folder.set("temporaryExpanded", null);
      forceReflow(containerElement);
    });
    return height;
  }
  function applyHeight(foldable, elem) {
    elem.style.height = foldable.styleHeight;
  }
  function bindFoldable(foldable, elem) {
    foldable.value("expanded").emitter.on("beforechange", () => {
      foldable.set("completed", false);
      if (isEmpty(foldable.get("expandedHeight"))) {
        const h3 = computeExpandedFolderHeight(foldable, elem);
        if (h3 > 0) {
          foldable.set("expandedHeight", h3);
        }
      }
      foldable.set("shouldFixHeight", true);
      forceReflow(elem);
    });
    foldable.emitter.on("change", () => {
      applyHeight(foldable, elem);
    });
    applyHeight(foldable, elem);
    elem.addEventListener("transitionend", (ev) => {
      if (ev.propertyName !== "height") {
        return;
      }
      foldable.cleanUpTransition();
    });
  }
  var FolderApi = class extends ContainerBladeApi {
    constructor(controller, pool) {
      super(controller, pool);
      this.emitter_ = new Emitter();
      this.controller.foldable.value("expanded").emitter.on("change", (ev) => {
        this.emitter_.emit("fold", new TpFoldEvent(this, ev.sender.rawValue));
      });
      this.rackApi_.on("change", (ev) => {
        this.emitter_.emit("change", ev);
      });
    }
    get expanded() {
      return this.controller.foldable.get("expanded");
    }
    set expanded(expanded) {
      this.controller.foldable.set("expanded", expanded);
    }
    get title() {
      return this.controller.props.get("title");
    }
    set title(title) {
      this.controller.props.set("title", title);
    }
    get children() {
      return this.rackApi_.children;
    }
    addBinding(object, key, opt_params) {
      return this.rackApi_.addBinding(object, key, opt_params);
    }
    addFolder(params2) {
      return this.rackApi_.addFolder(params2);
    }
    addButton(params2) {
      return this.rackApi_.addButton(params2);
    }
    addTab(params2) {
      return this.rackApi_.addTab(params2);
    }
    add(api, opt_index) {
      return this.rackApi_.add(api, opt_index);
    }
    remove(api) {
      this.rackApi_.remove(api);
    }
    addBlade(params2) {
      return this.rackApi_.addBlade(params2);
    }
    on(eventName, handler) {
      const bh = handler.bind(this);
      this.emitter_.on(eventName, (ev) => {
        bh(ev);
      }, {
        key: handler
      });
      return this;
    }
    off(eventName, handler) {
      this.emitter_.off(eventName, handler);
      return this;
    }
  };
  var bladeContainerClassName = ClassName("cnt");
  var FolderView = class {
    constructor(doc, config) {
      var _a;
      this.className_ = ClassName((_a = config.viewName) !== null && _a !== void 0 ? _a : "fld");
      this.element = doc.createElement("div");
      this.element.classList.add(this.className_(), bladeContainerClassName());
      config.viewProps.bindClassModifiers(this.element);
      this.foldable_ = config.foldable;
      this.foldable_.bindExpandedClass(this.element, this.className_(void 0, "expanded"));
      bindValueMap(this.foldable_, "completed", valueToClassName(this.element, this.className_(void 0, "cpl")));
      const buttonElem = doc.createElement("button");
      buttonElem.classList.add(this.className_("b"));
      bindValueMap(config.props, "title", (title) => {
        if (isEmpty(title)) {
          this.element.classList.add(this.className_(void 0, "not"));
        } else {
          this.element.classList.remove(this.className_(void 0, "not"));
        }
      });
      config.viewProps.bindDisabled(buttonElem);
      this.element.appendChild(buttonElem);
      this.buttonElement = buttonElem;
      const indentElem = doc.createElement("div");
      indentElem.classList.add(this.className_("i"));
      this.element.appendChild(indentElem);
      const titleElem = doc.createElement("div");
      titleElem.classList.add(this.className_("t"));
      bindValueToTextContent(config.props.value("title"), titleElem);
      this.buttonElement.appendChild(titleElem);
      this.titleElement = titleElem;
      const markElem = doc.createElement("div");
      markElem.classList.add(this.className_("m"));
      this.buttonElement.appendChild(markElem);
      const containerElem = doc.createElement("div");
      containerElem.classList.add(this.className_("c"));
      this.element.appendChild(containerElem);
      this.containerElement = containerElem;
    }
  };
  var FolderController = class extends ContainerBladeController {
    constructor(doc, config) {
      var _a;
      const foldable = Foldable.create((_a = config.expanded) !== null && _a !== void 0 ? _a : true);
      const view = new FolderView(doc, {
        foldable,
        props: config.props,
        viewName: config.root ? "rot" : void 0,
        viewProps: config.viewProps
      });
      super(Object.assign(Object.assign({}, config), { rackController: new RackController({
        blade: config.blade,
        element: view.containerElement,
        root: config.root,
        viewProps: config.viewProps
      }), view }));
      this.onTitleClick_ = this.onTitleClick_.bind(this);
      this.props = config.props;
      this.foldable = foldable;
      bindFoldable(this.foldable, this.view.containerElement);
      this.rackController.rack.emitter.on("add", () => {
        this.foldable.cleanUpTransition();
      });
      this.rackController.rack.emitter.on("remove", () => {
        this.foldable.cleanUpTransition();
      });
      this.view.buttonElement.addEventListener("click", this.onTitleClick_);
    }
    get document() {
      return this.view.element.ownerDocument;
    }
    importState(state) {
      return importBladeState(state, (s3) => super.importState(s3), (p3) => ({
        expanded: p3.required.boolean,
        title: p3.optional.string
      }), (result) => {
        this.foldable.set("expanded", result.expanded);
        this.props.set("title", result.title);
        return true;
      });
    }
    exportState() {
      return exportBladeState(() => super.exportState(), {
        expanded: this.foldable.get("expanded"),
        title: this.props.get("title")
      });
    }
    onTitleClick_() {
      this.foldable.set("expanded", !this.foldable.get("expanded"));
    }
  };
  var FolderBladePlugin = createPlugin({
    id: "folder",
    type: "blade",
    accept(params2) {
      const result = parseRecord(params2, (p3) => ({
        title: p3.required.string,
        view: p3.required.constant("folder"),
        expanded: p3.optional.boolean
      }));
      return result ? { params: result } : null;
    },
    controller(args) {
      return new FolderController(args.document, {
        blade: args.blade,
        expanded: args.params.expanded,
        props: ValueMap.fromObject({
          title: args.params.title
        }),
        viewProps: args.viewProps
      });
    },
    api(args) {
      if (!(args.controller instanceof FolderController)) {
        return null;
      }
      return new FolderApi(args.controller, args.pool);
    }
  });
  var cn$o = ClassName("");
  function valueToModifier(elem, modifier) {
    return valueToClassName(elem, cn$o(void 0, modifier));
  }
  var ViewProps = class _ViewProps extends ValueMap {
    constructor(valueMap) {
      var _a;
      super(valueMap);
      this.onDisabledChange_ = this.onDisabledChange_.bind(this);
      this.onParentChange_ = this.onParentChange_.bind(this);
      this.onParentGlobalDisabledChange_ = this.onParentGlobalDisabledChange_.bind(this);
      [this.globalDisabled_, this.setGlobalDisabled_] = createReadonlyValue(createValue(this.getGlobalDisabled_()));
      this.value("disabled").emitter.on("change", this.onDisabledChange_);
      this.value("parent").emitter.on("change", this.onParentChange_);
      (_a = this.get("parent")) === null || _a === void 0 ? void 0 : _a.globalDisabled.emitter.on("change", this.onParentGlobalDisabledChange_);
    }
    static create(opt_initialValue) {
      var _a, _b, _c;
      const initialValue = opt_initialValue !== null && opt_initialValue !== void 0 ? opt_initialValue : {};
      return new _ViewProps(ValueMap.createCore({
        disabled: (_a = initialValue.disabled) !== null && _a !== void 0 ? _a : false,
        disposed: false,
        hidden: (_b = initialValue.hidden) !== null && _b !== void 0 ? _b : false,
        parent: (_c = initialValue.parent) !== null && _c !== void 0 ? _c : null
      }));
    }
    get globalDisabled() {
      return this.globalDisabled_;
    }
    bindClassModifiers(elem) {
      bindValue(this.globalDisabled_, valueToModifier(elem, "disabled"));
      bindValueMap(this, "hidden", valueToModifier(elem, "hidden"));
    }
    bindDisabled(target) {
      bindValue(this.globalDisabled_, (disabled) => {
        target.disabled = disabled;
      });
    }
    bindTabIndex(elem) {
      bindValue(this.globalDisabled_, (disabled) => {
        elem.tabIndex = disabled ? -1 : 0;
      });
    }
    handleDispose(callback) {
      this.value("disposed").emitter.on("change", (disposed) => {
        if (disposed) {
          callback();
        }
      });
    }
    importState(state) {
      this.set("disabled", state.disabled);
      this.set("hidden", state.hidden);
    }
    exportState() {
      return {
        disabled: this.get("disabled"),
        hidden: this.get("hidden")
      };
    }
    getGlobalDisabled_() {
      const parent = this.get("parent");
      const parentDisabled = parent ? parent.globalDisabled.rawValue : false;
      return parentDisabled || this.get("disabled");
    }
    updateGlobalDisabled_() {
      this.setGlobalDisabled_(this.getGlobalDisabled_());
    }
    onDisabledChange_() {
      this.updateGlobalDisabled_();
    }
    onParentGlobalDisabledChange_() {
      this.updateGlobalDisabled_();
    }
    onParentChange_(ev) {
      var _a;
      const prevParent = ev.previousRawValue;
      prevParent === null || prevParent === void 0 ? void 0 : prevParent.globalDisabled.emitter.off("change", this.onParentGlobalDisabledChange_);
      (_a = this.get("parent")) === null || _a === void 0 ? void 0 : _a.globalDisabled.emitter.on("change", this.onParentGlobalDisabledChange_);
      this.updateGlobalDisabled_();
    }
  };
  var cn$n = ClassName("tbp");
  var TabPageView = class {
    constructor(doc, config) {
      this.element = doc.createElement("div");
      this.element.classList.add(cn$n());
      config.viewProps.bindClassModifiers(this.element);
      const containerElem = doc.createElement("div");
      containerElem.classList.add(cn$n("c"));
      this.element.appendChild(containerElem);
      this.containerElement = containerElem;
    }
  };
  var cn$m = ClassName("tbi");
  var TabItemView = class {
    constructor(doc, config) {
      this.element = doc.createElement("div");
      this.element.classList.add(cn$m());
      config.viewProps.bindClassModifiers(this.element);
      bindValueMap(config.props, "selected", (selected) => {
        if (selected) {
          this.element.classList.add(cn$m(void 0, "sel"));
        } else {
          this.element.classList.remove(cn$m(void 0, "sel"));
        }
      });
      const buttonElem = doc.createElement("button");
      buttonElem.classList.add(cn$m("b"));
      config.viewProps.bindDisabled(buttonElem);
      this.element.appendChild(buttonElem);
      this.buttonElement = buttonElem;
      const titleElem = doc.createElement("div");
      titleElem.classList.add(cn$m("t"));
      bindValueToTextContent(config.props.value("title"), titleElem);
      this.buttonElement.appendChild(titleElem);
      this.titleElement = titleElem;
    }
  };
  var TabItemController = class {
    constructor(doc, config) {
      this.emitter = new Emitter();
      this.onClick_ = this.onClick_.bind(this);
      this.props = config.props;
      this.viewProps = config.viewProps;
      this.view = new TabItemView(doc, {
        props: config.props,
        viewProps: config.viewProps
      });
      this.view.buttonElement.addEventListener("click", this.onClick_);
    }
    onClick_() {
      this.emitter.emit("click", {
        sender: this
      });
    }
  };
  var TabPageController = class extends ContainerBladeController {
    constructor(doc, config) {
      const view = new TabPageView(doc, {
        viewProps: config.viewProps
      });
      super(Object.assign(Object.assign({}, config), { rackController: new RackController({
        blade: config.blade,
        element: view.containerElement,
        viewProps: config.viewProps
      }), view }));
      this.onItemClick_ = this.onItemClick_.bind(this);
      this.ic_ = new TabItemController(doc, {
        props: config.itemProps,
        viewProps: ViewProps.create()
      });
      this.ic_.emitter.on("click", this.onItemClick_);
      this.props = config.props;
      bindValueMap(this.props, "selected", (selected) => {
        this.itemController.props.set("selected", selected);
        this.viewProps.set("hidden", !selected);
      });
    }
    get itemController() {
      return this.ic_;
    }
    importState(state) {
      return importBladeState(state, (s3) => super.importState(s3), (p3) => ({
        selected: p3.required.boolean,
        title: p3.required.string
      }), (result) => {
        this.ic_.props.set("selected", result.selected);
        this.ic_.props.set("title", result.title);
        return true;
      });
    }
    exportState() {
      return exportBladeState(() => super.exportState(), {
        selected: this.ic_.props.get("selected"),
        title: this.ic_.props.get("title")
      });
    }
    onItemClick_() {
      this.props.set("selected", true);
    }
  };
  var TabApi = class extends ContainerBladeApi {
    constructor(controller, pool) {
      super(controller, pool);
      this.emitter_ = new Emitter();
      this.onSelect_ = this.onSelect_.bind(this);
      this.pool_ = pool;
      this.rackApi_.on("change", (ev) => {
        this.emitter_.emit("change", ev);
      });
      this.controller.tab.selectedIndex.emitter.on("change", this.onSelect_);
    }
    get pages() {
      return this.rackApi_.children;
    }
    addPage(params2) {
      const doc = this.controller.view.element.ownerDocument;
      const pc = new TabPageController(doc, {
        blade: createBlade(),
        itemProps: ValueMap.fromObject({
          selected: false,
          title: params2.title
        }),
        props: ValueMap.fromObject({
          selected: false
        }),
        viewProps: ViewProps.create()
      });
      const papi = this.pool_.createApi(pc);
      return this.rackApi_.add(papi, params2.index);
    }
    removePage(index) {
      this.rackApi_.remove(this.rackApi_.children[index]);
    }
    on(eventName, handler) {
      const bh = handler.bind(this);
      this.emitter_.on(eventName, (ev) => {
        bh(ev);
      }, {
        key: handler
      });
      return this;
    }
    off(eventName, handler) {
      this.emitter_.off(eventName, handler);
      return this;
    }
    onSelect_(ev) {
      this.emitter_.emit("select", new TpTabSelectEvent(this, ev.rawValue));
    }
  };
  var TabPageApi = class extends ContainerBladeApi {
    get title() {
      var _a;
      return (_a = this.controller.itemController.props.get("title")) !== null && _a !== void 0 ? _a : "";
    }
    set title(title) {
      this.controller.itemController.props.set("title", title);
    }
    get selected() {
      return this.controller.props.get("selected");
    }
    set selected(selected) {
      this.controller.props.set("selected", selected);
    }
    get children() {
      return this.rackApi_.children;
    }
    addButton(params2) {
      return this.rackApi_.addButton(params2);
    }
    addFolder(params2) {
      return this.rackApi_.addFolder(params2);
    }
    addTab(params2) {
      return this.rackApi_.addTab(params2);
    }
    add(api, opt_index) {
      this.rackApi_.add(api, opt_index);
    }
    remove(api) {
      this.rackApi_.remove(api);
    }
    addBinding(object, key, opt_params) {
      return this.rackApi_.addBinding(object, key, opt_params);
    }
    addBlade(params2) {
      return this.rackApi_.addBlade(params2);
    }
  };
  var INDEX_NOT_SELECTED = -1;
  var Tab = class {
    constructor() {
      this.onItemSelectedChange_ = this.onItemSelectedChange_.bind(this);
      this.empty = createValue(true);
      this.selectedIndex = createValue(INDEX_NOT_SELECTED);
      this.items_ = [];
    }
    add(item, opt_index) {
      const index = opt_index !== null && opt_index !== void 0 ? opt_index : this.items_.length;
      this.items_.splice(index, 0, item);
      item.emitter.on("change", this.onItemSelectedChange_);
      this.keepSelection_();
    }
    remove(item) {
      const index = this.items_.indexOf(item);
      if (index < 0) {
        return;
      }
      this.items_.splice(index, 1);
      item.emitter.off("change", this.onItemSelectedChange_);
      this.keepSelection_();
    }
    keepSelection_() {
      if (this.items_.length === 0) {
        this.selectedIndex.rawValue = INDEX_NOT_SELECTED;
        this.empty.rawValue = true;
        return;
      }
      const firstSelIndex = this.items_.findIndex((s3) => s3.rawValue);
      if (firstSelIndex < 0) {
        this.items_.forEach((s3, i2) => {
          s3.rawValue = i2 === 0;
        });
        this.selectedIndex.rawValue = 0;
      } else {
        this.items_.forEach((s3, i2) => {
          s3.rawValue = i2 === firstSelIndex;
        });
        this.selectedIndex.rawValue = firstSelIndex;
      }
      this.empty.rawValue = false;
    }
    onItemSelectedChange_(ev) {
      if (ev.rawValue) {
        const index = this.items_.findIndex((s3) => s3 === ev.sender);
        this.items_.forEach((s3, i2) => {
          s3.rawValue = i2 === index;
        });
        this.selectedIndex.rawValue = index;
      } else {
        this.keepSelection_();
      }
    }
  };
  var cn$l = ClassName("tab");
  var TabView = class {
    constructor(doc, config) {
      this.element = doc.createElement("div");
      this.element.classList.add(cn$l(), bladeContainerClassName());
      config.viewProps.bindClassModifiers(this.element);
      bindValue(config.empty, valueToClassName(this.element, cn$l(void 0, "nop")));
      const titleElem = doc.createElement("div");
      titleElem.classList.add(cn$l("t"));
      this.element.appendChild(titleElem);
      this.itemsElement = titleElem;
      const indentElem = doc.createElement("div");
      indentElem.classList.add(cn$l("i"));
      this.element.appendChild(indentElem);
      const contentsElem = doc.createElement("div");
      contentsElem.classList.add(cn$l("c"));
      this.element.appendChild(contentsElem);
      this.contentsElement = contentsElem;
    }
  };
  var TabController = class extends ContainerBladeController {
    constructor(doc, config) {
      const tab = new Tab();
      const view = new TabView(doc, {
        empty: tab.empty,
        viewProps: config.viewProps
      });
      super({
        blade: config.blade,
        rackController: new RackController({
          blade: config.blade,
          element: view.contentsElement,
          viewProps: config.viewProps
        }),
        view
      });
      this.onRackAdd_ = this.onRackAdd_.bind(this);
      this.onRackRemove_ = this.onRackRemove_.bind(this);
      const rack = this.rackController.rack;
      rack.emitter.on("add", this.onRackAdd_);
      rack.emitter.on("remove", this.onRackRemove_);
      this.tab = tab;
    }
    add(pc, opt_index) {
      this.rackController.rack.add(pc, opt_index);
    }
    remove(index) {
      this.rackController.rack.remove(this.rackController.rack.children[index]);
    }
    onRackAdd_(ev) {
      if (!ev.root) {
        return;
      }
      const pc = ev.bladeController;
      insertElementAt(this.view.itemsElement, pc.itemController.view.element, ev.index);
      pc.itemController.viewProps.set("parent", this.viewProps);
      this.tab.add(pc.props.value("selected"));
    }
    onRackRemove_(ev) {
      if (!ev.root) {
        return;
      }
      const pc = ev.bladeController;
      removeElement(pc.itemController.view.element);
      pc.itemController.viewProps.set("parent", null);
      this.tab.remove(pc.props.value("selected"));
    }
  };
  var TabBladePlugin = createPlugin({
    id: "tab",
    type: "blade",
    accept(params2) {
      const result = parseRecord(params2, (p3) => ({
        pages: p3.required.array(p3.required.object({ title: p3.required.string })),
        view: p3.required.constant("tab")
      }));
      if (!result || result.pages.length === 0) {
        return null;
      }
      return { params: result };
    },
    controller(args) {
      const c4 = new TabController(args.document, {
        blade: args.blade,
        viewProps: args.viewProps
      });
      args.params.pages.forEach((p3) => {
        const pc = new TabPageController(args.document, {
          blade: createBlade(),
          itemProps: ValueMap.fromObject({
            selected: false,
            title: p3.title
          }),
          props: ValueMap.fromObject({
            selected: false
          }),
          viewProps: ViewProps.create()
        });
        c4.add(pc);
      });
      return c4;
    },
    api(args) {
      if (args.controller instanceof TabController) {
        return new TabApi(args.controller, args.pool);
      }
      if (args.controller instanceof TabPageController) {
        return new TabPageApi(args.controller, args.pool);
      }
      return null;
    }
  });
  function createBladeController(plugin, args) {
    const ac = plugin.accept(args.params);
    if (!ac) {
      return null;
    }
    const params2 = parseRecord(args.params, (p3) => ({
      disabled: p3.optional.boolean,
      hidden: p3.optional.boolean
    }));
    return plugin.controller({
      blade: createBlade(),
      document: args.document,
      params: forceCast(Object.assign(Object.assign({}, ac.params), { disabled: params2 === null || params2 === void 0 ? void 0 : params2.disabled, hidden: params2 === null || params2 === void 0 ? void 0 : params2.hidden })),
      viewProps: ViewProps.create({
        disabled: params2 === null || params2 === void 0 ? void 0 : params2.disabled,
        hidden: params2 === null || params2 === void 0 ? void 0 : params2.hidden
      })
    });
  }
  var ListInputBindingApi = class extends BindingApi {
    get options() {
      return this.controller.valueController.props.get("options");
    }
    set options(options) {
      this.controller.valueController.props.set("options", options);
    }
  };
  var ManualTicker = class {
    constructor() {
      this.disabled = false;
      this.emitter = new Emitter();
    }
    dispose() {
    }
    tick() {
      if (this.disabled) {
        return;
      }
      this.emitter.emit("tick", {
        sender: this
      });
    }
  };
  var IntervalTicker = class {
    constructor(doc, interval) {
      this.disabled_ = false;
      this.timerId_ = null;
      this.onTick_ = this.onTick_.bind(this);
      this.doc_ = doc;
      this.emitter = new Emitter();
      this.interval_ = interval;
      this.setTimer_();
    }
    get disabled() {
      return this.disabled_;
    }
    set disabled(inactive) {
      this.disabled_ = inactive;
      if (this.disabled_) {
        this.clearTimer_();
      } else {
        this.setTimer_();
      }
    }
    dispose() {
      this.clearTimer_();
    }
    clearTimer_() {
      if (this.timerId_ === null) {
        return;
      }
      const win = this.doc_.defaultView;
      if (win) {
        win.clearInterval(this.timerId_);
      }
      this.timerId_ = null;
    }
    setTimer_() {
      this.clearTimer_();
      if (this.interval_ <= 0) {
        return;
      }
      const win = this.doc_.defaultView;
      if (win) {
        this.timerId_ = win.setInterval(this.onTick_, this.interval_);
      }
    }
    onTick_() {
      if (this.disabled_) {
        return;
      }
      this.emitter.emit("tick", {
        sender: this
      });
    }
  };
  var CompositeConstraint = class {
    constructor(constraints) {
      this.constraints = constraints;
    }
    constrain(value) {
      return this.constraints.reduce((result, c4) => {
        return c4.constrain(result);
      }, value);
    }
  };
  function findConstraint(c4, constraintClass) {
    if (c4 instanceof constraintClass) {
      return c4;
    }
    if (c4 instanceof CompositeConstraint) {
      const result = c4.constraints.reduce((tmpResult, sc) => {
        if (tmpResult) {
          return tmpResult;
        }
        return sc instanceof constraintClass ? sc : null;
      }, null);
      if (result) {
        return result;
      }
    }
    return null;
  }
  var ListConstraint = class {
    constructor(options) {
      this.values = ValueMap.fromObject({
        options
      });
    }
    constrain(value) {
      const opts = this.values.get("options");
      if (opts.length === 0) {
        return value;
      }
      const matched = opts.filter((item) => {
        return item.value === value;
      }).length > 0;
      return matched ? value : opts[0].value;
    }
  };
  function parseListOptions(value) {
    var _a;
    const p3 = MicroParsers;
    if (Array.isArray(value)) {
      return (_a = parseRecord({ items: value }, (p4) => ({
        items: p4.required.array(p4.required.object({
          text: p4.required.string,
          value: p4.required.raw
        }))
      }))) === null || _a === void 0 ? void 0 : _a.items;
    }
    if (typeof value === "object") {
      return p3.required.raw(value).value;
    }
    return void 0;
  }
  function normalizeListOptions(options) {
    if (Array.isArray(options)) {
      return options;
    }
    const items = [];
    Object.keys(options).forEach((text) => {
      items.push({ text, value: options[text] });
    });
    return items;
  }
  function createListConstraint(options) {
    return !isEmpty(options) ? new ListConstraint(normalizeListOptions(forceCast(options))) : null;
  }
  var cn$k = ClassName("lst");
  var ListView = class {
    constructor(doc, config) {
      this.onValueChange_ = this.onValueChange_.bind(this);
      this.props_ = config.props;
      this.element = doc.createElement("div");
      this.element.classList.add(cn$k());
      config.viewProps.bindClassModifiers(this.element);
      const selectElem = doc.createElement("select");
      selectElem.classList.add(cn$k("s"));
      config.viewProps.bindDisabled(selectElem);
      this.element.appendChild(selectElem);
      this.selectElement = selectElem;
      const markElem = doc.createElement("div");
      markElem.classList.add(cn$k("m"));
      markElem.appendChild(createSvgIconElement(doc, "dropdown"));
      this.element.appendChild(markElem);
      config.value.emitter.on("change", this.onValueChange_);
      this.value_ = config.value;
      bindValueMap(this.props_, "options", (opts) => {
        removeChildElements(this.selectElement);
        opts.forEach((item) => {
          const optionElem = doc.createElement("option");
          optionElem.textContent = item.text;
          this.selectElement.appendChild(optionElem);
        });
        this.update_();
      });
    }
    update_() {
      const values = this.props_.get("options").map((o3) => o3.value);
      this.selectElement.selectedIndex = values.indexOf(this.value_.rawValue);
    }
    onValueChange_() {
      this.update_();
    }
  };
  var ListController = class {
    constructor(doc, config) {
      this.onSelectChange_ = this.onSelectChange_.bind(this);
      this.props = config.props;
      this.value = config.value;
      this.viewProps = config.viewProps;
      this.view = new ListView(doc, {
        props: this.props,
        value: this.value,
        viewProps: this.viewProps
      });
      this.view.selectElement.addEventListener("change", this.onSelectChange_);
    }
    onSelectChange_(e11) {
      const selectElem = forceCast(e11.currentTarget);
      this.value.rawValue = this.props.get("options")[selectElem.selectedIndex].value;
    }
    importProps(state) {
      return importBladeState(state, null, (p3) => ({
        options: p3.required.custom(parseListOptions)
      }), (result) => {
        this.props.set("options", normalizeListOptions(result.options));
        return true;
      });
    }
    exportProps() {
      return exportBladeState(null, {
        options: this.props.get("options")
      });
    }
  };
  var cn$j = ClassName("pop");
  var PopupView = class {
    constructor(doc, config) {
      this.element = doc.createElement("div");
      this.element.classList.add(cn$j());
      config.viewProps.bindClassModifiers(this.element);
      bindValue(config.shows, valueToClassName(this.element, cn$j(void 0, "v")));
    }
  };
  var PopupController = class {
    constructor(doc, config) {
      this.shows = createValue(false);
      this.viewProps = config.viewProps;
      this.view = new PopupView(doc, {
        shows: this.shows,
        viewProps: this.viewProps
      });
    }
  };
  var cn$i = ClassName("txt");
  var TextView = class {
    constructor(doc, config) {
      this.onChange_ = this.onChange_.bind(this);
      this.element = doc.createElement("div");
      this.element.classList.add(cn$i());
      config.viewProps.bindClassModifiers(this.element);
      this.props_ = config.props;
      this.props_.emitter.on("change", this.onChange_);
      const inputElem = doc.createElement("input");
      inputElem.classList.add(cn$i("i"));
      inputElem.type = "text";
      config.viewProps.bindDisabled(inputElem);
      this.element.appendChild(inputElem);
      this.inputElement = inputElem;
      config.value.emitter.on("change", this.onChange_);
      this.value_ = config.value;
      this.refresh();
    }
    refresh() {
      const formatter = this.props_.get("formatter");
      this.inputElement.value = formatter(this.value_.rawValue);
    }
    onChange_() {
      this.refresh();
    }
  };
  var TextController = class {
    constructor(doc, config) {
      this.onInputChange_ = this.onInputChange_.bind(this);
      this.parser_ = config.parser;
      this.props = config.props;
      this.value = config.value;
      this.viewProps = config.viewProps;
      this.view = new TextView(doc, {
        props: config.props,
        value: this.value,
        viewProps: this.viewProps
      });
      this.view.inputElement.addEventListener("change", this.onInputChange_);
    }
    onInputChange_(e11) {
      const inputElem = forceCast(e11.currentTarget);
      const value = inputElem.value;
      const parsedValue = this.parser_(value);
      if (!isEmpty(parsedValue)) {
        this.value.rawValue = parsedValue;
      }
      this.view.refresh();
    }
  };
  function boolToString(value) {
    return String(value);
  }
  function boolFromUnknown(value) {
    if (value === "false") {
      return false;
    }
    return !!value;
  }
  function BooleanFormatter(value) {
    return boolToString(value);
  }
  function composeParsers(parsers) {
    return (text) => {
      return parsers.reduce((result, parser) => {
        if (result !== null) {
          return result;
        }
        return parser(text);
      }, null);
    };
  }
  var innerFormatter = createNumberFormatter(0);
  function formatPercentage(value) {
    return innerFormatter(value) + "%";
  }
  function stringFromUnknown(value) {
    return String(value);
  }
  function formatString(value) {
    return value;
  }
  function connectValues({ primary, secondary, forward, backward }) {
    let changing = false;
    function preventFeedback(callback) {
      if (changing) {
        return;
      }
      changing = true;
      callback();
      changing = false;
    }
    primary.emitter.on("change", (ev) => {
      preventFeedback(() => {
        secondary.setRawValue(forward(primary.rawValue, secondary.rawValue), ev.options);
      });
    });
    secondary.emitter.on("change", (ev) => {
      preventFeedback(() => {
        primary.setRawValue(backward(primary.rawValue, secondary.rawValue), ev.options);
      });
      preventFeedback(() => {
        secondary.setRawValue(forward(primary.rawValue, secondary.rawValue), ev.options);
      });
    });
    preventFeedback(() => {
      secondary.setRawValue(forward(primary.rawValue, secondary.rawValue), {
        forceEmit: false,
        last: true
      });
    });
  }
  function getStepForKey(keyScale, keys) {
    const step2 = keyScale * (keys.altKey ? 0.1 : 1) * (keys.shiftKey ? 10 : 1);
    if (keys.upKey) {
      return +step2;
    } else if (keys.downKey) {
      return -step2;
    }
    return 0;
  }
  function getVerticalStepKeys(ev) {
    return {
      altKey: ev.altKey,
      downKey: ev.key === "ArrowDown",
      shiftKey: ev.shiftKey,
      upKey: ev.key === "ArrowUp"
    };
  }
  function getHorizontalStepKeys(ev) {
    return {
      altKey: ev.altKey,
      downKey: ev.key === "ArrowLeft",
      shiftKey: ev.shiftKey,
      upKey: ev.key === "ArrowRight"
    };
  }
  function isVerticalArrowKey(key) {
    return key === "ArrowUp" || key === "ArrowDown";
  }
  function isArrowKey(key) {
    return isVerticalArrowKey(key) || key === "ArrowLeft" || key === "ArrowRight";
  }
  function computeOffset$1(ev, elem) {
    var _a, _b;
    const win = elem.ownerDocument.defaultView;
    const rect = elem.getBoundingClientRect();
    return {
      x: ev.pageX - (((_a = win && win.scrollX) !== null && _a !== void 0 ? _a : 0) + rect.left),
      y: ev.pageY - (((_b = win && win.scrollY) !== null && _b !== void 0 ? _b : 0) + rect.top)
    };
  }
  var PointerHandler = class {
    constructor(element) {
      this.lastTouch_ = null;
      this.onDocumentMouseMove_ = this.onDocumentMouseMove_.bind(this);
      this.onDocumentMouseUp_ = this.onDocumentMouseUp_.bind(this);
      this.onMouseDown_ = this.onMouseDown_.bind(this);
      this.onTouchEnd_ = this.onTouchEnd_.bind(this);
      this.onTouchMove_ = this.onTouchMove_.bind(this);
      this.onTouchStart_ = this.onTouchStart_.bind(this);
      this.elem_ = element;
      this.emitter = new Emitter();
      element.addEventListener("touchstart", this.onTouchStart_, {
        passive: false
      });
      element.addEventListener("touchmove", this.onTouchMove_, {
        passive: true
      });
      element.addEventListener("touchend", this.onTouchEnd_);
      element.addEventListener("mousedown", this.onMouseDown_);
    }
    computePosition_(offset) {
      const rect = this.elem_.getBoundingClientRect();
      return {
        bounds: {
          width: rect.width,
          height: rect.height
        },
        point: offset ? {
          x: offset.x,
          y: offset.y
        } : null
      };
    }
    onMouseDown_(ev) {
      var _a;
      ev.preventDefault();
      (_a = ev.currentTarget) === null || _a === void 0 ? void 0 : _a.focus();
      const doc = this.elem_.ownerDocument;
      doc.addEventListener("mousemove", this.onDocumentMouseMove_);
      doc.addEventListener("mouseup", this.onDocumentMouseUp_);
      this.emitter.emit("down", {
        altKey: ev.altKey,
        data: this.computePosition_(computeOffset$1(ev, this.elem_)),
        sender: this,
        shiftKey: ev.shiftKey
      });
    }
    onDocumentMouseMove_(ev) {
      this.emitter.emit("move", {
        altKey: ev.altKey,
        data: this.computePosition_(computeOffset$1(ev, this.elem_)),
        sender: this,
        shiftKey: ev.shiftKey
      });
    }
    onDocumentMouseUp_(ev) {
      const doc = this.elem_.ownerDocument;
      doc.removeEventListener("mousemove", this.onDocumentMouseMove_);
      doc.removeEventListener("mouseup", this.onDocumentMouseUp_);
      this.emitter.emit("up", {
        altKey: ev.altKey,
        data: this.computePosition_(computeOffset$1(ev, this.elem_)),
        sender: this,
        shiftKey: ev.shiftKey
      });
    }
    onTouchStart_(ev) {
      ev.preventDefault();
      const touch = ev.targetTouches.item(0);
      const rect = this.elem_.getBoundingClientRect();
      this.emitter.emit("down", {
        altKey: ev.altKey,
        data: this.computePosition_(touch ? {
          x: touch.clientX - rect.left,
          y: touch.clientY - rect.top
        } : void 0),
        sender: this,
        shiftKey: ev.shiftKey
      });
      this.lastTouch_ = touch;
    }
    onTouchMove_(ev) {
      const touch = ev.targetTouches.item(0);
      const rect = this.elem_.getBoundingClientRect();
      this.emitter.emit("move", {
        altKey: ev.altKey,
        data: this.computePosition_(touch ? {
          x: touch.clientX - rect.left,
          y: touch.clientY - rect.top
        } : void 0),
        sender: this,
        shiftKey: ev.shiftKey
      });
      this.lastTouch_ = touch;
    }
    onTouchEnd_(ev) {
      var _a;
      const touch = (_a = ev.targetTouches.item(0)) !== null && _a !== void 0 ? _a : this.lastTouch_;
      const rect = this.elem_.getBoundingClientRect();
      this.emitter.emit("up", {
        altKey: ev.altKey,
        data: this.computePosition_(touch ? {
          x: touch.clientX - rect.left,
          y: touch.clientY - rect.top
        } : void 0),
        sender: this,
        shiftKey: ev.shiftKey
      });
    }
  };
  var cn$h = ClassName("txt");
  var NumberTextView = class {
    constructor(doc, config) {
      this.onChange_ = this.onChange_.bind(this);
      this.props_ = config.props;
      this.props_.emitter.on("change", this.onChange_);
      this.element = doc.createElement("div");
      this.element.classList.add(cn$h(), cn$h(void 0, "num"));
      if (config.arrayPosition) {
        this.element.classList.add(cn$h(void 0, config.arrayPosition));
      }
      config.viewProps.bindClassModifiers(this.element);
      const inputElem = doc.createElement("input");
      inputElem.classList.add(cn$h("i"));
      inputElem.type = "text";
      config.viewProps.bindDisabled(inputElem);
      this.element.appendChild(inputElem);
      this.inputElement = inputElem;
      this.onDraggingChange_ = this.onDraggingChange_.bind(this);
      this.dragging_ = config.dragging;
      this.dragging_.emitter.on("change", this.onDraggingChange_);
      this.element.classList.add(cn$h());
      this.inputElement.classList.add(cn$h("i"));
      const knobElem = doc.createElement("div");
      knobElem.classList.add(cn$h("k"));
      this.element.appendChild(knobElem);
      this.knobElement = knobElem;
      const guideElem = doc.createElementNS(SVG_NS, "svg");
      guideElem.classList.add(cn$h("g"));
      this.knobElement.appendChild(guideElem);
      const bodyElem = doc.createElementNS(SVG_NS, "path");
      bodyElem.classList.add(cn$h("gb"));
      guideElem.appendChild(bodyElem);
      this.guideBodyElem_ = bodyElem;
      const headElem = doc.createElementNS(SVG_NS, "path");
      headElem.classList.add(cn$h("gh"));
      guideElem.appendChild(headElem);
      this.guideHeadElem_ = headElem;
      const tooltipElem = doc.createElement("div");
      tooltipElem.classList.add(ClassName("tt")());
      this.knobElement.appendChild(tooltipElem);
      this.tooltipElem_ = tooltipElem;
      config.value.emitter.on("change", this.onChange_);
      this.value = config.value;
      this.refresh();
    }
    onDraggingChange_(ev) {
      if (ev.rawValue === null) {
        this.element.classList.remove(cn$h(void 0, "drg"));
        return;
      }
      this.element.classList.add(cn$h(void 0, "drg"));
      const x2 = ev.rawValue / this.props_.get("pointerScale");
      const aox = x2 + (x2 > 0 ? -1 : x2 < 0 ? 1 : 0);
      const adx = constrainRange(-aox, -4, 4);
      this.guideHeadElem_.setAttributeNS(null, "d", [`M ${aox + adx},0 L${aox},4 L${aox + adx},8`, `M ${x2},-1 L${x2},9`].join(" "));
      this.guideBodyElem_.setAttributeNS(null, "d", `M 0,4 L${x2},4`);
      const formatter = this.props_.get("formatter");
      this.tooltipElem_.textContent = formatter(this.value.rawValue);
      this.tooltipElem_.style.left = `${x2}px`;
    }
    refresh() {
      const formatter = this.props_.get("formatter");
      this.inputElement.value = formatter(this.value.rawValue);
    }
    onChange_() {
      this.refresh();
    }
  };
  var NumberTextController = class {
    constructor(doc, config) {
      var _a;
      this.originRawValue_ = 0;
      this.onInputChange_ = this.onInputChange_.bind(this);
      this.onInputKeyDown_ = this.onInputKeyDown_.bind(this);
      this.onInputKeyUp_ = this.onInputKeyUp_.bind(this);
      this.onPointerDown_ = this.onPointerDown_.bind(this);
      this.onPointerMove_ = this.onPointerMove_.bind(this);
      this.onPointerUp_ = this.onPointerUp_.bind(this);
      this.parser_ = config.parser;
      this.props = config.props;
      this.sliderProps_ = (_a = config.sliderProps) !== null && _a !== void 0 ? _a : null;
      this.value = config.value;
      this.viewProps = config.viewProps;
      this.dragging_ = createValue(null);
      this.view = new NumberTextView(doc, {
        arrayPosition: config.arrayPosition,
        dragging: this.dragging_,
        props: this.props,
        value: this.value,
        viewProps: this.viewProps
      });
      this.view.inputElement.addEventListener("change", this.onInputChange_);
      this.view.inputElement.addEventListener("keydown", this.onInputKeyDown_);
      this.view.inputElement.addEventListener("keyup", this.onInputKeyUp_);
      const ph = new PointerHandler(this.view.knobElement);
      ph.emitter.on("down", this.onPointerDown_);
      ph.emitter.on("move", this.onPointerMove_);
      ph.emitter.on("up", this.onPointerUp_);
    }
    constrainValue_(value) {
      var _a, _b;
      const min = (_a = this.sliderProps_) === null || _a === void 0 ? void 0 : _a.get("min");
      const max = (_b = this.sliderProps_) === null || _b === void 0 ? void 0 : _b.get("max");
      let v3 = value;
      if (min !== void 0) {
        v3 = Math.max(v3, min);
      }
      if (max !== void 0) {
        v3 = Math.min(v3, max);
      }
      return v3;
    }
    onInputChange_(e11) {
      const inputElem = forceCast(e11.currentTarget);
      const value = inputElem.value;
      const parsedValue = this.parser_(value);
      if (!isEmpty(parsedValue)) {
        this.value.rawValue = this.constrainValue_(parsedValue);
      }
      this.view.refresh();
    }
    onInputKeyDown_(ev) {
      const step2 = getStepForKey(this.props.get("keyScale"), getVerticalStepKeys(ev));
      if (step2 === 0) {
        return;
      }
      this.value.setRawValue(this.constrainValue_(this.value.rawValue + step2), {
        forceEmit: false,
        last: false
      });
    }
    onInputKeyUp_(ev) {
      const step2 = getStepForKey(this.props.get("keyScale"), getVerticalStepKeys(ev));
      if (step2 === 0) {
        return;
      }
      this.value.setRawValue(this.value.rawValue, {
        forceEmit: true,
        last: true
      });
    }
    onPointerDown_() {
      this.originRawValue_ = this.value.rawValue;
      this.dragging_.rawValue = 0;
    }
    computeDraggingValue_(data) {
      if (!data.point) {
        return null;
      }
      const dx = data.point.x - data.bounds.width / 2;
      return this.constrainValue_(this.originRawValue_ + dx * this.props.get("pointerScale"));
    }
    onPointerMove_(ev) {
      const v3 = this.computeDraggingValue_(ev.data);
      if (v3 === null) {
        return;
      }
      this.value.setRawValue(v3, {
        forceEmit: false,
        last: false
      });
      this.dragging_.rawValue = this.value.rawValue - this.originRawValue_;
    }
    onPointerUp_(ev) {
      const v3 = this.computeDraggingValue_(ev.data);
      if (v3 === null) {
        return;
      }
      this.value.setRawValue(v3, {
        forceEmit: true,
        last: true
      });
      this.dragging_.rawValue = null;
    }
  };
  var cn$g = ClassName("sld");
  var SliderView = class {
    constructor(doc, config) {
      this.onChange_ = this.onChange_.bind(this);
      this.props_ = config.props;
      this.props_.emitter.on("change", this.onChange_);
      this.element = doc.createElement("div");
      this.element.classList.add(cn$g());
      config.viewProps.bindClassModifiers(this.element);
      const trackElem = doc.createElement("div");
      trackElem.classList.add(cn$g("t"));
      config.viewProps.bindTabIndex(trackElem);
      this.element.appendChild(trackElem);
      this.trackElement = trackElem;
      const knobElem = doc.createElement("div");
      knobElem.classList.add(cn$g("k"));
      this.trackElement.appendChild(knobElem);
      this.knobElement = knobElem;
      config.value.emitter.on("change", this.onChange_);
      this.value = config.value;
      this.update_();
    }
    update_() {
      const p3 = constrainRange(mapRange(this.value.rawValue, this.props_.get("min"), this.props_.get("max"), 0, 100), 0, 100);
      this.knobElement.style.width = `${p3}%`;
    }
    onChange_() {
      this.update_();
    }
  };
  var SliderController = class {
    constructor(doc, config) {
      this.onKeyDown_ = this.onKeyDown_.bind(this);
      this.onKeyUp_ = this.onKeyUp_.bind(this);
      this.onPointerDownOrMove_ = this.onPointerDownOrMove_.bind(this);
      this.onPointerUp_ = this.onPointerUp_.bind(this);
      this.value = config.value;
      this.viewProps = config.viewProps;
      this.props = config.props;
      this.view = new SliderView(doc, {
        props: this.props,
        value: this.value,
        viewProps: this.viewProps
      });
      this.ptHandler_ = new PointerHandler(this.view.trackElement);
      this.ptHandler_.emitter.on("down", this.onPointerDownOrMove_);
      this.ptHandler_.emitter.on("move", this.onPointerDownOrMove_);
      this.ptHandler_.emitter.on("up", this.onPointerUp_);
      this.view.trackElement.addEventListener("keydown", this.onKeyDown_);
      this.view.trackElement.addEventListener("keyup", this.onKeyUp_);
    }
    handlePointerEvent_(d4, opts) {
      if (!d4.point) {
        return;
      }
      this.value.setRawValue(mapRange(constrainRange(d4.point.x, 0, d4.bounds.width), 0, d4.bounds.width, this.props.get("min"), this.props.get("max")), opts);
    }
    onPointerDownOrMove_(ev) {
      this.handlePointerEvent_(ev.data, {
        forceEmit: false,
        last: false
      });
    }
    onPointerUp_(ev) {
      this.handlePointerEvent_(ev.data, {
        forceEmit: true,
        last: true
      });
    }
    onKeyDown_(ev) {
      const step2 = getStepForKey(this.props.get("keyScale"), getHorizontalStepKeys(ev));
      if (step2 === 0) {
        return;
      }
      this.value.setRawValue(this.value.rawValue + step2, {
        forceEmit: false,
        last: false
      });
    }
    onKeyUp_(ev) {
      const step2 = getStepForKey(this.props.get("keyScale"), getHorizontalStepKeys(ev));
      if (step2 === 0) {
        return;
      }
      this.value.setRawValue(this.value.rawValue, {
        forceEmit: true,
        last: true
      });
    }
  };
  var cn$f = ClassName("sldtxt");
  var SliderTextView = class {
    constructor(doc, config) {
      this.element = doc.createElement("div");
      this.element.classList.add(cn$f());
      const sliderElem = doc.createElement("div");
      sliderElem.classList.add(cn$f("s"));
      this.sliderView_ = config.sliderView;
      sliderElem.appendChild(this.sliderView_.element);
      this.element.appendChild(sliderElem);
      const textElem = doc.createElement("div");
      textElem.classList.add(cn$f("t"));
      this.textView_ = config.textView;
      textElem.appendChild(this.textView_.element);
      this.element.appendChild(textElem);
    }
  };
  var SliderTextController = class {
    constructor(doc, config) {
      this.value = config.value;
      this.viewProps = config.viewProps;
      this.sliderC_ = new SliderController(doc, {
        props: config.sliderProps,
        value: config.value,
        viewProps: this.viewProps
      });
      this.textC_ = new NumberTextController(doc, {
        parser: config.parser,
        props: config.textProps,
        sliderProps: config.sliderProps,
        value: config.value,
        viewProps: config.viewProps
      });
      this.view = new SliderTextView(doc, {
        sliderView: this.sliderC_.view,
        textView: this.textC_.view
      });
    }
    get sliderController() {
      return this.sliderC_;
    }
    get textController() {
      return this.textC_;
    }
    importProps(state) {
      return importBladeState(state, null, (p3) => ({
        max: p3.required.number,
        min: p3.required.number
      }), (result) => {
        const sliderProps = this.sliderC_.props;
        sliderProps.set("max", result.max);
        sliderProps.set("min", result.min);
        return true;
      });
    }
    exportProps() {
      const sliderProps = this.sliderC_.props;
      return exportBladeState(null, {
        max: sliderProps.get("max"),
        min: sliderProps.get("min")
      });
    }
  };
  function createSliderTextProps(config) {
    return {
      sliderProps: new ValueMap({
        keyScale: config.keyScale,
        max: config.max,
        min: config.min
      }),
      textProps: new ValueMap({
        formatter: createValue(config.formatter),
        keyScale: config.keyScale,
        pointerScale: createValue(config.pointerScale)
      })
    };
  }
  var CSS_VAR_MAP = {
    containerUnitSize: "cnt-usz"
  };
  function getCssVar(key) {
    return `--${CSS_VAR_MAP[key]}`;
  }
  function createPointDimensionParser(p3) {
    return createNumberTextInputParamsParser(p3);
  }
  function parsePointDimensionParams(value) {
    if (!isRecord(value)) {
      return void 0;
    }
    return parseRecord(value, createPointDimensionParser);
  }
  function createDimensionConstraint(params2, initialValue) {
    if (!params2) {
      return void 0;
    }
    const constraints = [];
    const cs = createStepConstraint(params2, initialValue);
    if (cs) {
      constraints.push(cs);
    }
    const rs = createRangeConstraint(params2);
    if (rs) {
      constraints.push(rs);
    }
    return new CompositeConstraint(constraints);
  }
  function isCompatible(ver) {
    if (!ver) {
      return false;
    }
    return ver.major === VERSION$1.major;
  }
  function parsePickerLayout(value) {
    if (value === "inline" || value === "popup") {
      return value;
    }
    return void 0;
  }
  function writePrimitive(target, value) {
    target.write(value);
  }
  var cn$e = ClassName("ckb");
  var CheckboxView = class {
    constructor(doc, config) {
      this.onValueChange_ = this.onValueChange_.bind(this);
      this.element = doc.createElement("div");
      this.element.classList.add(cn$e());
      config.viewProps.bindClassModifiers(this.element);
      const labelElem = doc.createElement("label");
      labelElem.classList.add(cn$e("l"));
      this.element.appendChild(labelElem);
      this.labelElement = labelElem;
      const inputElem = doc.createElement("input");
      inputElem.classList.add(cn$e("i"));
      inputElem.type = "checkbox";
      this.labelElement.appendChild(inputElem);
      this.inputElement = inputElem;
      config.viewProps.bindDisabled(this.inputElement);
      const wrapperElem = doc.createElement("div");
      wrapperElem.classList.add(cn$e("w"));
      this.labelElement.appendChild(wrapperElem);
      const markElem = createSvgIconElement(doc, "check");
      wrapperElem.appendChild(markElem);
      config.value.emitter.on("change", this.onValueChange_);
      this.value = config.value;
      this.update_();
    }
    update_() {
      this.inputElement.checked = this.value.rawValue;
    }
    onValueChange_() {
      this.update_();
    }
  };
  var CheckboxController = class {
    constructor(doc, config) {
      this.onInputChange_ = this.onInputChange_.bind(this);
      this.onLabelMouseDown_ = this.onLabelMouseDown_.bind(this);
      this.value = config.value;
      this.viewProps = config.viewProps;
      this.view = new CheckboxView(doc, {
        value: this.value,
        viewProps: this.viewProps
      });
      this.view.inputElement.addEventListener("change", this.onInputChange_);
      this.view.labelElement.addEventListener("mousedown", this.onLabelMouseDown_);
    }
    onInputChange_(ev) {
      const inputElem = forceCast(ev.currentTarget);
      this.value.rawValue = inputElem.checked;
      ev.preventDefault();
      ev.stopPropagation();
    }
    onLabelMouseDown_(ev) {
      ev.preventDefault();
    }
  };
  function createConstraint$6(params2) {
    const constraints = [];
    const lc = createListConstraint(params2.options);
    if (lc) {
      constraints.push(lc);
    }
    return new CompositeConstraint(constraints);
  }
  var BooleanInputPlugin = createPlugin({
    id: "input-bool",
    type: "input",
    accept: (value, params2) => {
      if (typeof value !== "boolean") {
        return null;
      }
      const result = parseRecord(params2, (p3) => ({
        options: p3.optional.custom(parseListOptions),
        readonly: p3.optional.constant(false)
      }));
      return result ? {
        initialValue: value,
        params: result
      } : null;
    },
    binding: {
      reader: (_args) => boolFromUnknown,
      constraint: (args) => createConstraint$6(args.params),
      writer: (_args) => writePrimitive
    },
    controller: (args) => {
      const doc = args.document;
      const value = args.value;
      const c4 = args.constraint;
      const lc = c4 && findConstraint(c4, ListConstraint);
      if (lc) {
        return new ListController(doc, {
          props: new ValueMap({
            options: lc.values.value("options")
          }),
          value,
          viewProps: args.viewProps
        });
      }
      return new CheckboxController(doc, {
        value,
        viewProps: args.viewProps
      });
    },
    api(args) {
      if (typeof args.controller.value.rawValue !== "boolean") {
        return null;
      }
      if (args.controller.valueController instanceof ListController) {
        return new ListInputBindingApi(args.controller);
      }
      return null;
    }
  });
  var cn$d = ClassName("col");
  var ColorView = class {
    constructor(doc, config) {
      this.element = doc.createElement("div");
      this.element.classList.add(cn$d());
      config.foldable.bindExpandedClass(this.element, cn$d(void 0, "expanded"));
      bindValueMap(config.foldable, "completed", valueToClassName(this.element, cn$d(void 0, "cpl")));
      const headElem = doc.createElement("div");
      headElem.classList.add(cn$d("h"));
      this.element.appendChild(headElem);
      const swatchElem = doc.createElement("div");
      swatchElem.classList.add(cn$d("s"));
      headElem.appendChild(swatchElem);
      this.swatchElement = swatchElem;
      const textElem = doc.createElement("div");
      textElem.classList.add(cn$d("t"));
      headElem.appendChild(textElem);
      this.textElement = textElem;
      if (config.pickerLayout === "inline") {
        const pickerElem = doc.createElement("div");
        pickerElem.classList.add(cn$d("p"));
        this.element.appendChild(pickerElem);
        this.pickerElement = pickerElem;
      } else {
        this.pickerElement = null;
      }
    }
  };
  function rgbToHslInt(r4, g3, b3) {
    const rp = constrainRange(r4 / 255, 0, 1);
    const gp = constrainRange(g3 / 255, 0, 1);
    const bp = constrainRange(b3 / 255, 0, 1);
    const cmax = Math.max(rp, gp, bp);
    const cmin = Math.min(rp, gp, bp);
    const c4 = cmax - cmin;
    let h3 = 0;
    let s3 = 0;
    const l4 = (cmin + cmax) / 2;
    if (c4 !== 0) {
      s3 = c4 / (1 - Math.abs(cmax + cmin - 1));
      if (rp === cmax) {
        h3 = (gp - bp) / c4;
      } else if (gp === cmax) {
        h3 = 2 + (bp - rp) / c4;
      } else {
        h3 = 4 + (rp - gp) / c4;
      }
      h3 = h3 / 6 + (h3 < 0 ? 1 : 0);
    }
    return [h3 * 360, s3 * 100, l4 * 100];
  }
  function hslToRgbInt(h3, s3, l4) {
    const hp = (h3 % 360 + 360) % 360;
    const sp = constrainRange(s3 / 100, 0, 1);
    const lp = constrainRange(l4 / 100, 0, 1);
    const c4 = (1 - Math.abs(2 * lp - 1)) * sp;
    const x2 = c4 * (1 - Math.abs(hp / 60 % 2 - 1));
    const m3 = lp - c4 / 2;
    let rp, gp, bp;
    if (hp >= 0 && hp < 60) {
      [rp, gp, bp] = [c4, x2, 0];
    } else if (hp >= 60 && hp < 120) {
      [rp, gp, bp] = [x2, c4, 0];
    } else if (hp >= 120 && hp < 180) {
      [rp, gp, bp] = [0, c4, x2];
    } else if (hp >= 180 && hp < 240) {
      [rp, gp, bp] = [0, x2, c4];
    } else if (hp >= 240 && hp < 300) {
      [rp, gp, bp] = [x2, 0, c4];
    } else {
      [rp, gp, bp] = [c4, 0, x2];
    }
    return [(rp + m3) * 255, (gp + m3) * 255, (bp + m3) * 255];
  }
  function rgbToHsvInt(r4, g3, b3) {
    const rp = constrainRange(r4 / 255, 0, 1);
    const gp = constrainRange(g3 / 255, 0, 1);
    const bp = constrainRange(b3 / 255, 0, 1);
    const cmax = Math.max(rp, gp, bp);
    const cmin = Math.min(rp, gp, bp);
    const d4 = cmax - cmin;
    let h3;
    if (d4 === 0) {
      h3 = 0;
    } else if (cmax === rp) {
      h3 = 60 * (((gp - bp) / d4 % 6 + 6) % 6);
    } else if (cmax === gp) {
      h3 = 60 * ((bp - rp) / d4 + 2);
    } else {
      h3 = 60 * ((rp - gp) / d4 + 4);
    }
    const s3 = cmax === 0 ? 0 : d4 / cmax;
    const v3 = cmax;
    return [h3, s3 * 100, v3 * 100];
  }
  function hsvToRgbInt(h3, s3, v3) {
    const hp = loopRange(h3, 360);
    const sp = constrainRange(s3 / 100, 0, 1);
    const vp = constrainRange(v3 / 100, 0, 1);
    const c4 = vp * sp;
    const x2 = c4 * (1 - Math.abs(hp / 60 % 2 - 1));
    const m3 = vp - c4;
    let rp, gp, bp;
    if (hp >= 0 && hp < 60) {
      [rp, gp, bp] = [c4, x2, 0];
    } else if (hp >= 60 && hp < 120) {
      [rp, gp, bp] = [x2, c4, 0];
    } else if (hp >= 120 && hp < 180) {
      [rp, gp, bp] = [0, c4, x2];
    } else if (hp >= 180 && hp < 240) {
      [rp, gp, bp] = [0, x2, c4];
    } else if (hp >= 240 && hp < 300) {
      [rp, gp, bp] = [x2, 0, c4];
    } else {
      [rp, gp, bp] = [c4, 0, x2];
    }
    return [(rp + m3) * 255, (gp + m3) * 255, (bp + m3) * 255];
  }
  function hslToHsvInt(h3, s3, l4) {
    const sd = l4 + s3 * (100 - Math.abs(2 * l4 - 100)) / (2 * 100);
    return [
      h3,
      sd !== 0 ? s3 * (100 - Math.abs(2 * l4 - 100)) / sd : 0,
      l4 + s3 * (100 - Math.abs(2 * l4 - 100)) / (2 * 100)
    ];
  }
  function hsvToHslInt(h3, s3, v3) {
    const sd = 100 - Math.abs(v3 * (200 - s3) / 100 - 100);
    return [h3, sd !== 0 ? s3 * v3 / sd : 0, v3 * (200 - s3) / (2 * 100)];
  }
  function removeAlphaComponent(comps) {
    return [comps[0], comps[1], comps[2]];
  }
  function appendAlphaComponent(comps, alpha) {
    return [comps[0], comps[1], comps[2], alpha];
  }
  var MODE_CONVERTER_MAP = {
    hsl: {
      hsl: (h3, s3, l4) => [h3, s3, l4],
      hsv: hslToHsvInt,
      rgb: hslToRgbInt
    },
    hsv: {
      hsl: hsvToHslInt,
      hsv: (h3, s3, v3) => [h3, s3, v3],
      rgb: hsvToRgbInt
    },
    rgb: {
      hsl: rgbToHslInt,
      hsv: rgbToHsvInt,
      rgb: (r4, g3, b3) => [r4, g3, b3]
    }
  };
  function getColorMaxComponents(mode, type) {
    return [
      type === "float" ? 1 : mode === "rgb" ? 255 : 360,
      type === "float" ? 1 : mode === "rgb" ? 255 : 100,
      type === "float" ? 1 : mode === "rgb" ? 255 : 100
    ];
  }
  function loopHueRange(hue, max) {
    return hue === max ? max : loopRange(hue, max);
  }
  function constrainColorComponents(components, mode, type) {
    var _a;
    const ms = getColorMaxComponents(mode, type);
    return [
      mode === "rgb" ? constrainRange(components[0], 0, ms[0]) : loopHueRange(components[0], ms[0]),
      constrainRange(components[1], 0, ms[1]),
      constrainRange(components[2], 0, ms[2]),
      constrainRange((_a = components[3]) !== null && _a !== void 0 ? _a : 1, 0, 1)
    ];
  }
  function convertColorType(comps, mode, from, to) {
    const fms = getColorMaxComponents(mode, from);
    const tms = getColorMaxComponents(mode, to);
    return comps.map((c4, index) => c4 / fms[index] * tms[index]);
  }
  function convertColor(components, from, to) {
    const intComps = convertColorType(components, from.mode, from.type, "int");
    const result = MODE_CONVERTER_MAP[from.mode][to.mode](...intComps);
    return convertColorType(result, to.mode, "int", to.type);
  }
  var IntColor = class _IntColor {
    static black() {
      return new _IntColor([0, 0, 0], "rgb");
    }
    constructor(comps, mode) {
      this.type = "int";
      this.mode = mode;
      this.comps_ = constrainColorComponents(comps, mode, this.type);
    }
    getComponents(opt_mode) {
      return appendAlphaComponent(convertColor(removeAlphaComponent(this.comps_), { mode: this.mode, type: this.type }, { mode: opt_mode !== null && opt_mode !== void 0 ? opt_mode : this.mode, type: this.type }), this.comps_[3]);
    }
    toRgbaObject() {
      const rgbComps = this.getComponents("rgb");
      return {
        r: rgbComps[0],
        g: rgbComps[1],
        b: rgbComps[2],
        a: rgbComps[3]
      };
    }
  };
  var cn$c = ClassName("colp");
  var ColorPickerView = class {
    constructor(doc, config) {
      this.alphaViews_ = null;
      this.element = doc.createElement("div");
      this.element.classList.add(cn$c());
      config.viewProps.bindClassModifiers(this.element);
      const hsvElem = doc.createElement("div");
      hsvElem.classList.add(cn$c("hsv"));
      const svElem = doc.createElement("div");
      svElem.classList.add(cn$c("sv"));
      this.svPaletteView_ = config.svPaletteView;
      svElem.appendChild(this.svPaletteView_.element);
      hsvElem.appendChild(svElem);
      const hElem = doc.createElement("div");
      hElem.classList.add(cn$c("h"));
      this.hPaletteView_ = config.hPaletteView;
      hElem.appendChild(this.hPaletteView_.element);
      hsvElem.appendChild(hElem);
      this.element.appendChild(hsvElem);
      const rgbElem = doc.createElement("div");
      rgbElem.classList.add(cn$c("rgb"));
      this.textsView_ = config.textsView;
      rgbElem.appendChild(this.textsView_.element);
      this.element.appendChild(rgbElem);
      if (config.alphaViews) {
        this.alphaViews_ = {
          palette: config.alphaViews.palette,
          text: config.alphaViews.text
        };
        const aElem = doc.createElement("div");
        aElem.classList.add(cn$c("a"));
        const apElem = doc.createElement("div");
        apElem.classList.add(cn$c("ap"));
        apElem.appendChild(this.alphaViews_.palette.element);
        aElem.appendChild(apElem);
        const atElem = doc.createElement("div");
        atElem.classList.add(cn$c("at"));
        atElem.appendChild(this.alphaViews_.text.element);
        aElem.appendChild(atElem);
        this.element.appendChild(aElem);
      }
    }
    get allFocusableElements() {
      const elems = [
        this.svPaletteView_.element,
        this.hPaletteView_.element,
        this.textsView_.modeSelectElement,
        ...this.textsView_.inputViews.map((v3) => v3.inputElement)
      ];
      if (this.alphaViews_) {
        elems.push(this.alphaViews_.palette.element, this.alphaViews_.text.inputElement);
      }
      return elems;
    }
  };
  function parseColorType(value) {
    return value === "int" ? "int" : value === "float" ? "float" : void 0;
  }
  function parseColorInputParams(params2) {
    return parseRecord(params2, (p3) => ({
      color: p3.optional.object({
        alpha: p3.optional.boolean,
        type: p3.optional.custom(parseColorType)
      }),
      expanded: p3.optional.boolean,
      picker: p3.optional.custom(parsePickerLayout),
      readonly: p3.optional.constant(false)
    }));
  }
  function getKeyScaleForColor(forAlpha) {
    return forAlpha ? 0.1 : 1;
  }
  function extractColorType(params2) {
    var _a;
    return (_a = params2.color) === null || _a === void 0 ? void 0 : _a.type;
  }
  var FloatColor = class {
    constructor(comps, mode) {
      this.type = "float";
      this.mode = mode;
      this.comps_ = constrainColorComponents(comps, mode, this.type);
    }
    getComponents(opt_mode) {
      return appendAlphaComponent(convertColor(removeAlphaComponent(this.comps_), { mode: this.mode, type: this.type }, { mode: opt_mode !== null && opt_mode !== void 0 ? opt_mode : this.mode, type: this.type }), this.comps_[3]);
    }
    toRgbaObject() {
      const rgbComps = this.getComponents("rgb");
      return {
        r: rgbComps[0],
        g: rgbComps[1],
        b: rgbComps[2],
        a: rgbComps[3]
      };
    }
  };
  var TYPE_TO_CONSTRUCTOR_MAP = {
    int: (comps, mode) => new IntColor(comps, mode),
    float: (comps, mode) => new FloatColor(comps, mode)
  };
  function createColor(comps, mode, type) {
    return TYPE_TO_CONSTRUCTOR_MAP[type](comps, mode);
  }
  function isFloatColor(c4) {
    return c4.type === "float";
  }
  function isIntColor(c4) {
    return c4.type === "int";
  }
  function convertFloatToInt(cf) {
    const comps = cf.getComponents();
    const ms = getColorMaxComponents(cf.mode, "int");
    return new IntColor([
      Math.round(mapRange(comps[0], 0, 1, 0, ms[0])),
      Math.round(mapRange(comps[1], 0, 1, 0, ms[1])),
      Math.round(mapRange(comps[2], 0, 1, 0, ms[2])),
      comps[3]
    ], cf.mode);
  }
  function convertIntToFloat(ci) {
    const comps = ci.getComponents();
    const ms = getColorMaxComponents(ci.mode, "int");
    return new FloatColor([
      mapRange(comps[0], 0, ms[0], 0, 1),
      mapRange(comps[1], 0, ms[1], 0, 1),
      mapRange(comps[2], 0, ms[2], 0, 1),
      comps[3]
    ], ci.mode);
  }
  function mapColorType(c4, type) {
    if (c4.type === type) {
      return c4;
    }
    if (isIntColor(c4) && type === "float") {
      return convertIntToFloat(c4);
    }
    if (isFloatColor(c4) && type === "int") {
      return convertFloatToInt(c4);
    }
    throw TpError.shouldNeverHappen();
  }
  function equalsStringColorFormat(f1, f22) {
    return f1.alpha === f22.alpha && f1.mode === f22.mode && f1.notation === f22.notation && f1.type === f22.type;
  }
  function parseCssNumberOrPercentage(text, max) {
    const m3 = text.match(/^(.+)%$/);
    if (!m3) {
      return Math.min(parseFloat(text), max);
    }
    return Math.min(parseFloat(m3[1]) * 0.01 * max, max);
  }
  var ANGLE_TO_DEG_MAP = {
    deg: (angle) => angle,
    grad: (angle) => angle * 360 / 400,
    rad: (angle) => angle * 360 / (2 * Math.PI),
    turn: (angle) => angle * 360
  };
  function parseCssNumberOrAngle(text) {
    const m3 = text.match(/^([0-9.]+?)(deg|grad|rad|turn)$/);
    if (!m3) {
      return parseFloat(text);
    }
    const angle = parseFloat(m3[1]);
    const unit = m3[2];
    return ANGLE_TO_DEG_MAP[unit](angle);
  }
  function parseFunctionalRgbColorComponents(text) {
    const m3 = text.match(/^rgb\(\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*\)$/);
    if (!m3) {
      return null;
    }
    const comps = [
      parseCssNumberOrPercentage(m3[1], 255),
      parseCssNumberOrPercentage(m3[2], 255),
      parseCssNumberOrPercentage(m3[3], 255)
    ];
    if (isNaN(comps[0]) || isNaN(comps[1]) || isNaN(comps[2])) {
      return null;
    }
    return comps;
  }
  function parseFunctionalRgbColor(text) {
    const comps = parseFunctionalRgbColorComponents(text);
    return comps ? new IntColor(comps, "rgb") : null;
  }
  function parseFunctionalRgbaColorComponents(text) {
    const m3 = text.match(/^rgba\(\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*\)$/);
    if (!m3) {
      return null;
    }
    const comps = [
      parseCssNumberOrPercentage(m3[1], 255),
      parseCssNumberOrPercentage(m3[2], 255),
      parseCssNumberOrPercentage(m3[3], 255),
      parseCssNumberOrPercentage(m3[4], 1)
    ];
    if (isNaN(comps[0]) || isNaN(comps[1]) || isNaN(comps[2]) || isNaN(comps[3])) {
      return null;
    }
    return comps;
  }
  function parseFunctionalRgbaColor(text) {
    const comps = parseFunctionalRgbaColorComponents(text);
    return comps ? new IntColor(comps, "rgb") : null;
  }
  function parseFunctionalHslColorComponents(text) {
    const m3 = text.match(/^hsl\(\s*([0-9A-Fa-f.]+(?:deg|grad|rad|turn)?)\s*,\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*\)$/);
    if (!m3) {
      return null;
    }
    const comps = [
      parseCssNumberOrAngle(m3[1]),
      parseCssNumberOrPercentage(m3[2], 100),
      parseCssNumberOrPercentage(m3[3], 100)
    ];
    if (isNaN(comps[0]) || isNaN(comps[1]) || isNaN(comps[2])) {
      return null;
    }
    return comps;
  }
  function parseFunctionalHslColor(text) {
    const comps = parseFunctionalHslColorComponents(text);
    return comps ? new IntColor(comps, "hsl") : null;
  }
  function parseHslaColorComponents(text) {
    const m3 = text.match(/^hsla\(\s*([0-9A-Fa-f.]+(?:deg|grad|rad|turn)?)\s*,\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*\)$/);
    if (!m3) {
      return null;
    }
    const comps = [
      parseCssNumberOrAngle(m3[1]),
      parseCssNumberOrPercentage(m3[2], 100),
      parseCssNumberOrPercentage(m3[3], 100),
      parseCssNumberOrPercentage(m3[4], 1)
    ];
    if (isNaN(comps[0]) || isNaN(comps[1]) || isNaN(comps[2]) || isNaN(comps[3])) {
      return null;
    }
    return comps;
  }
  function parseFunctionalHslaColor(text) {
    const comps = parseHslaColorComponents(text);
    return comps ? new IntColor(comps, "hsl") : null;
  }
  function parseHexRgbColorComponents(text) {
    const mRgb = text.match(/^#([0-9A-Fa-f])([0-9A-Fa-f])([0-9A-Fa-f])$/);
    if (mRgb) {
      return [
        parseInt(mRgb[1] + mRgb[1], 16),
        parseInt(mRgb[2] + mRgb[2], 16),
        parseInt(mRgb[3] + mRgb[3], 16)
      ];
    }
    const mRrggbb = text.match(/^(?:#|0x)([0-9A-Fa-f]{2})([0-9A-Fa-f]{2})([0-9A-Fa-f]{2})$/);
    if (mRrggbb) {
      return [
        parseInt(mRrggbb[1], 16),
        parseInt(mRrggbb[2], 16),
        parseInt(mRrggbb[3], 16)
      ];
    }
    return null;
  }
  function parseHexRgbColor(text) {
    const comps = parseHexRgbColorComponents(text);
    return comps ? new IntColor(comps, "rgb") : null;
  }
  function parseHexRgbaColorComponents(text) {
    const mRgb = text.match(/^#([0-9A-Fa-f])([0-9A-Fa-f])([0-9A-Fa-f])([0-9A-Fa-f])$/);
    if (mRgb) {
      return [
        parseInt(mRgb[1] + mRgb[1], 16),
        parseInt(mRgb[2] + mRgb[2], 16),
        parseInt(mRgb[3] + mRgb[3], 16),
        mapRange(parseInt(mRgb[4] + mRgb[4], 16), 0, 255, 0, 1)
      ];
    }
    const mRrggbb = text.match(/^(?:#|0x)?([0-9A-Fa-f]{2})([0-9A-Fa-f]{2})([0-9A-Fa-f]{2})([0-9A-Fa-f]{2})$/);
    if (mRrggbb) {
      return [
        parseInt(mRrggbb[1], 16),
        parseInt(mRrggbb[2], 16),
        parseInt(mRrggbb[3], 16),
        mapRange(parseInt(mRrggbb[4], 16), 0, 255, 0, 1)
      ];
    }
    return null;
  }
  function parseHexRgbaColor(text) {
    const comps = parseHexRgbaColorComponents(text);
    return comps ? new IntColor(comps, "rgb") : null;
  }
  function parseObjectRgbColorComponents(text) {
    const m3 = text.match(/^\{\s*r\s*:\s*([0-9A-Fa-f.]+%?)\s*,\s*g\s*:\s*([0-9A-Fa-f.]+%?)\s*,\s*b\s*:\s*([0-9A-Fa-f.]+%?)\s*\}$/);
    if (!m3) {
      return null;
    }
    const comps = [
      parseFloat(m3[1]),
      parseFloat(m3[2]),
      parseFloat(m3[3])
    ];
    if (isNaN(comps[0]) || isNaN(comps[1]) || isNaN(comps[2])) {
      return null;
    }
    return comps;
  }
  function createObjectRgbColorParser(type) {
    return (text) => {
      const comps = parseObjectRgbColorComponents(text);
      return comps ? createColor(comps, "rgb", type) : null;
    };
  }
  function parseObjectRgbaColorComponents(text) {
    const m3 = text.match(/^\{\s*r\s*:\s*([0-9A-Fa-f.]+%?)\s*,\s*g\s*:\s*([0-9A-Fa-f.]+%?)\s*,\s*b\s*:\s*([0-9A-Fa-f.]+%?)\s*,\s*a\s*:\s*([0-9A-Fa-f.]+%?)\s*\}$/);
    if (!m3) {
      return null;
    }
    const comps = [
      parseFloat(m3[1]),
      parseFloat(m3[2]),
      parseFloat(m3[3]),
      parseFloat(m3[4])
    ];
    if (isNaN(comps[0]) || isNaN(comps[1]) || isNaN(comps[2]) || isNaN(comps[3])) {
      return null;
    }
    return comps;
  }
  function createObjectRgbaColorParser(type) {
    return (text) => {
      const comps = parseObjectRgbaColorComponents(text);
      return comps ? createColor(comps, "rgb", type) : null;
    };
  }
  var PARSER_AND_RESULT = [
    {
      parser: parseHexRgbColorComponents,
      result: {
        alpha: false,
        mode: "rgb",
        notation: "hex"
      }
    },
    {
      parser: parseHexRgbaColorComponents,
      result: {
        alpha: true,
        mode: "rgb",
        notation: "hex"
      }
    },
    {
      parser: parseFunctionalRgbColorComponents,
      result: {
        alpha: false,
        mode: "rgb",
        notation: "func"
      }
    },
    {
      parser: parseFunctionalRgbaColorComponents,
      result: {
        alpha: true,
        mode: "rgb",
        notation: "func"
      }
    },
    {
      parser: parseFunctionalHslColorComponents,
      result: {
        alpha: false,
        mode: "hsl",
        notation: "func"
      }
    },
    {
      parser: parseHslaColorComponents,
      result: {
        alpha: true,
        mode: "hsl",
        notation: "func"
      }
    },
    {
      parser: parseObjectRgbColorComponents,
      result: {
        alpha: false,
        mode: "rgb",
        notation: "object"
      }
    },
    {
      parser: parseObjectRgbaColorComponents,
      result: {
        alpha: true,
        mode: "rgb",
        notation: "object"
      }
    }
  ];
  function detectStringColor(text) {
    return PARSER_AND_RESULT.reduce((prev, { parser, result: detection }) => {
      if (prev) {
        return prev;
      }
      return parser(text) ? detection : null;
    }, null);
  }
  function detectStringColorFormat(text, type = "int") {
    const r4 = detectStringColor(text);
    if (!r4) {
      return null;
    }
    if (r4.notation === "hex" && type !== "float") {
      return Object.assign(Object.assign({}, r4), { type: "int" });
    }
    if (r4.notation === "func") {
      return Object.assign(Object.assign({}, r4), { type });
    }
    return null;
  }
  function createColorStringParser(type) {
    const parsers = [
      parseHexRgbColor,
      parseHexRgbaColor,
      parseFunctionalRgbColor,
      parseFunctionalRgbaColor,
      parseFunctionalHslColor,
      parseFunctionalHslaColor
    ];
    if (type === "int") {
      parsers.push(createObjectRgbColorParser("int"), createObjectRgbaColorParser("int"));
    }
    if (type === "float") {
      parsers.push(createObjectRgbColorParser("float"), createObjectRgbaColorParser("float"));
    }
    const parser = composeParsers(parsers);
    return (text) => {
      const result = parser(text);
      return result ? mapColorType(result, type) : null;
    };
  }
  function readIntColorString(value) {
    const parser = createColorStringParser("int");
    if (typeof value !== "string") {
      return IntColor.black();
    }
    const result = parser(value);
    return result !== null && result !== void 0 ? result : IntColor.black();
  }
  function zerofill(comp) {
    const hex = constrainRange(Math.floor(comp), 0, 255).toString(16);
    return hex.length === 1 ? `0${hex}` : hex;
  }
  function colorToHexRgbString(value, prefix = "#") {
    const hexes = removeAlphaComponent(value.getComponents("rgb")).map(zerofill).join("");
    return `${prefix}${hexes}`;
  }
  function colorToHexRgbaString(value, prefix = "#") {
    const rgbaComps = value.getComponents("rgb");
    const hexes = [rgbaComps[0], rgbaComps[1], rgbaComps[2], rgbaComps[3] * 255].map(zerofill).join("");
    return `${prefix}${hexes}`;
  }
  function colorToFunctionalRgbString(value) {
    const formatter = createNumberFormatter(0);
    const ci = mapColorType(value, "int");
    const comps = removeAlphaComponent(ci.getComponents("rgb")).map((comp) => formatter(comp));
    return `rgb(${comps.join(", ")})`;
  }
  function colorToFunctionalRgbaString(value) {
    const aFormatter = createNumberFormatter(2);
    const rgbFormatter = createNumberFormatter(0);
    const ci = mapColorType(value, "int");
    const comps = ci.getComponents("rgb").map((comp, index) => {
      const formatter = index === 3 ? aFormatter : rgbFormatter;
      return formatter(comp);
    });
    return `rgba(${comps.join(", ")})`;
  }
  function colorToFunctionalHslString(value) {
    const formatters = [
      createNumberFormatter(0),
      formatPercentage,
      formatPercentage
    ];
    const ci = mapColorType(value, "int");
    const comps = removeAlphaComponent(ci.getComponents("hsl")).map((comp, index) => formatters[index](comp));
    return `hsl(${comps.join(", ")})`;
  }
  function colorToFunctionalHslaString(value) {
    const formatters = [
      createNumberFormatter(0),
      formatPercentage,
      formatPercentage,
      createNumberFormatter(2)
    ];
    const ci = mapColorType(value, "int");
    const comps = ci.getComponents("hsl").map((comp, index) => formatters[index](comp));
    return `hsla(${comps.join(", ")})`;
  }
  function colorToObjectRgbString(value, type) {
    const formatter = createNumberFormatter(type === "float" ? 2 : 0);
    const names = ["r", "g", "b"];
    const cc = mapColorType(value, type);
    const comps = removeAlphaComponent(cc.getComponents("rgb")).map((comp, index) => `${names[index]}: ${formatter(comp)}`);
    return `{${comps.join(", ")}}`;
  }
  function createObjectRgbColorFormatter(type) {
    return (value) => colorToObjectRgbString(value, type);
  }
  function colorToObjectRgbaString(value, type) {
    const aFormatter = createNumberFormatter(2);
    const rgbFormatter = createNumberFormatter(type === "float" ? 2 : 0);
    const names = ["r", "g", "b", "a"];
    const cc = mapColorType(value, type);
    const comps = cc.getComponents("rgb").map((comp, index) => {
      const formatter = index === 3 ? aFormatter : rgbFormatter;
      return `${names[index]}: ${formatter(comp)}`;
    });
    return `{${comps.join(", ")}}`;
  }
  function createObjectRgbaColorFormatter(type) {
    return (value) => colorToObjectRgbaString(value, type);
  }
  var FORMAT_AND_STRINGIFIERS = [
    {
      format: {
        alpha: false,
        mode: "rgb",
        notation: "hex",
        type: "int"
      },
      stringifier: colorToHexRgbString
    },
    {
      format: {
        alpha: true,
        mode: "rgb",
        notation: "hex",
        type: "int"
      },
      stringifier: colorToHexRgbaString
    },
    {
      format: {
        alpha: false,
        mode: "rgb",
        notation: "func",
        type: "int"
      },
      stringifier: colorToFunctionalRgbString
    },
    {
      format: {
        alpha: true,
        mode: "rgb",
        notation: "func",
        type: "int"
      },
      stringifier: colorToFunctionalRgbaString
    },
    {
      format: {
        alpha: false,
        mode: "hsl",
        notation: "func",
        type: "int"
      },
      stringifier: colorToFunctionalHslString
    },
    {
      format: {
        alpha: true,
        mode: "hsl",
        notation: "func",
        type: "int"
      },
      stringifier: colorToFunctionalHslaString
    },
    ...["int", "float"].reduce((prev, type) => {
      return [
        ...prev,
        {
          format: {
            alpha: false,
            mode: "rgb",
            notation: "object",
            type
          },
          stringifier: createObjectRgbColorFormatter(type)
        },
        {
          format: {
            alpha: true,
            mode: "rgb",
            notation: "object",
            type
          },
          stringifier: createObjectRgbaColorFormatter(type)
        }
      ];
    }, [])
  ];
  function findColorStringifier(format) {
    return FORMAT_AND_STRINGIFIERS.reduce((prev, fas) => {
      if (prev) {
        return prev;
      }
      return equalsStringColorFormat(fas.format, format) ? fas.stringifier : null;
    }, null);
  }
  var cn$b = ClassName("apl");
  var APaletteView = class {
    constructor(doc, config) {
      this.onValueChange_ = this.onValueChange_.bind(this);
      this.value = config.value;
      this.value.emitter.on("change", this.onValueChange_);
      this.element = doc.createElement("div");
      this.element.classList.add(cn$b());
      config.viewProps.bindClassModifiers(this.element);
      config.viewProps.bindTabIndex(this.element);
      const barElem = doc.createElement("div");
      barElem.classList.add(cn$b("b"));
      this.element.appendChild(barElem);
      const colorElem = doc.createElement("div");
      colorElem.classList.add(cn$b("c"));
      barElem.appendChild(colorElem);
      this.colorElem_ = colorElem;
      const markerElem = doc.createElement("div");
      markerElem.classList.add(cn$b("m"));
      this.element.appendChild(markerElem);
      this.markerElem_ = markerElem;
      const previewElem = doc.createElement("div");
      previewElem.classList.add(cn$b("p"));
      this.markerElem_.appendChild(previewElem);
      this.previewElem_ = previewElem;
      this.update_();
    }
    update_() {
      const c4 = this.value.rawValue;
      const rgbaComps = c4.getComponents("rgb");
      const leftColor = new IntColor([rgbaComps[0], rgbaComps[1], rgbaComps[2], 0], "rgb");
      const rightColor = new IntColor([rgbaComps[0], rgbaComps[1], rgbaComps[2], 255], "rgb");
      const gradientComps = [
        "to right",
        colorToFunctionalRgbaString(leftColor),
        colorToFunctionalRgbaString(rightColor)
      ];
      this.colorElem_.style.background = `linear-gradient(${gradientComps.join(",")})`;
      this.previewElem_.style.backgroundColor = colorToFunctionalRgbaString(c4);
      const left = mapRange(rgbaComps[3], 0, 1, 0, 100);
      this.markerElem_.style.left = `${left}%`;
    }
    onValueChange_() {
      this.update_();
    }
  };
  var APaletteController = class {
    constructor(doc, config) {
      this.onKeyDown_ = this.onKeyDown_.bind(this);
      this.onKeyUp_ = this.onKeyUp_.bind(this);
      this.onPointerDown_ = this.onPointerDown_.bind(this);
      this.onPointerMove_ = this.onPointerMove_.bind(this);
      this.onPointerUp_ = this.onPointerUp_.bind(this);
      this.value = config.value;
      this.viewProps = config.viewProps;
      this.view = new APaletteView(doc, {
        value: this.value,
        viewProps: this.viewProps
      });
      this.ptHandler_ = new PointerHandler(this.view.element);
      this.ptHandler_.emitter.on("down", this.onPointerDown_);
      this.ptHandler_.emitter.on("move", this.onPointerMove_);
      this.ptHandler_.emitter.on("up", this.onPointerUp_);
      this.view.element.addEventListener("keydown", this.onKeyDown_);
      this.view.element.addEventListener("keyup", this.onKeyUp_);
    }
    handlePointerEvent_(d4, opts) {
      if (!d4.point) {
        return;
      }
      const alpha = d4.point.x / d4.bounds.width;
      const c4 = this.value.rawValue;
      const [h3, s3, v3] = c4.getComponents("hsv");
      this.value.setRawValue(new IntColor([h3, s3, v3, alpha], "hsv"), opts);
    }
    onPointerDown_(ev) {
      this.handlePointerEvent_(ev.data, {
        forceEmit: false,
        last: false
      });
    }
    onPointerMove_(ev) {
      this.handlePointerEvent_(ev.data, {
        forceEmit: false,
        last: false
      });
    }
    onPointerUp_(ev) {
      this.handlePointerEvent_(ev.data, {
        forceEmit: true,
        last: true
      });
    }
    onKeyDown_(ev) {
      const step2 = getStepForKey(getKeyScaleForColor(true), getHorizontalStepKeys(ev));
      if (step2 === 0) {
        return;
      }
      const c4 = this.value.rawValue;
      const [h3, s3, v3, a2] = c4.getComponents("hsv");
      this.value.setRawValue(new IntColor([h3, s3, v3, a2 + step2], "hsv"), {
        forceEmit: false,
        last: false
      });
    }
    onKeyUp_(ev) {
      const step2 = getStepForKey(getKeyScaleForColor(true), getHorizontalStepKeys(ev));
      if (step2 === 0) {
        return;
      }
      this.value.setRawValue(this.value.rawValue, {
        forceEmit: true,
        last: true
      });
    }
  };
  var cn$a = ClassName("coltxt");
  function createModeSelectElement(doc) {
    const selectElem = doc.createElement("select");
    const items = [
      { text: "RGB", value: "rgb" },
      { text: "HSL", value: "hsl" },
      { text: "HSV", value: "hsv" },
      { text: "HEX", value: "hex" }
    ];
    selectElem.appendChild(items.reduce((frag, item) => {
      const optElem = doc.createElement("option");
      optElem.textContent = item.text;
      optElem.value = item.value;
      frag.appendChild(optElem);
      return frag;
    }, doc.createDocumentFragment()));
    return selectElem;
  }
  var ColorTextsView = class {
    constructor(doc, config) {
      this.element = doc.createElement("div");
      this.element.classList.add(cn$a());
      config.viewProps.bindClassModifiers(this.element);
      const modeElem = doc.createElement("div");
      modeElem.classList.add(cn$a("m"));
      this.modeElem_ = createModeSelectElement(doc);
      this.modeElem_.classList.add(cn$a("ms"));
      modeElem.appendChild(this.modeSelectElement);
      config.viewProps.bindDisabled(this.modeElem_);
      const modeMarkerElem = doc.createElement("div");
      modeMarkerElem.classList.add(cn$a("mm"));
      modeMarkerElem.appendChild(createSvgIconElement(doc, "dropdown"));
      modeElem.appendChild(modeMarkerElem);
      this.element.appendChild(modeElem);
      const inputsElem = doc.createElement("div");
      inputsElem.classList.add(cn$a("w"));
      this.element.appendChild(inputsElem);
      this.inputsElem_ = inputsElem;
      this.inputViews_ = config.inputViews;
      this.applyInputViews_();
      bindValue(config.mode, (mode) => {
        this.modeElem_.value = mode;
      });
    }
    get modeSelectElement() {
      return this.modeElem_;
    }
    get inputViews() {
      return this.inputViews_;
    }
    set inputViews(inputViews) {
      this.inputViews_ = inputViews;
      this.applyInputViews_();
    }
    applyInputViews_() {
      removeChildElements(this.inputsElem_);
      const doc = this.element.ownerDocument;
      this.inputViews_.forEach((v3) => {
        const compElem = doc.createElement("div");
        compElem.classList.add(cn$a("c"));
        compElem.appendChild(v3.element);
        this.inputsElem_.appendChild(compElem);
      });
    }
  };
  function createFormatter$2(type) {
    return createNumberFormatter(type === "float" ? 2 : 0);
  }
  function createConstraint$5(mode, type, index) {
    const max = getColorMaxComponents(mode, type)[index];
    return new DefiniteRangeConstraint({
      min: 0,
      max
    });
  }
  function createComponentController(doc, config, index) {
    return new NumberTextController(doc, {
      arrayPosition: index === 0 ? "fst" : index === 3 - 1 ? "lst" : "mid",
      parser: config.parser,
      props: ValueMap.fromObject({
        formatter: createFormatter$2(config.colorType),
        keyScale: getKeyScaleForColor(false),
        pointerScale: config.colorType === "float" ? 0.01 : 1
      }),
      value: createValue(0, {
        constraint: createConstraint$5(config.colorMode, config.colorType, index)
      }),
      viewProps: config.viewProps
    });
  }
  function createComponentControllers(doc, config) {
    const cc = {
      colorMode: config.colorMode,
      colorType: config.colorType,
      parser: parseNumber,
      viewProps: config.viewProps
    };
    return [0, 1, 2].map((i2) => {
      const c4 = createComponentController(doc, cc, i2);
      connectValues({
        primary: config.value,
        secondary: c4.value,
        forward(p3) {
          const mc = mapColorType(p3, config.colorType);
          return mc.getComponents(config.colorMode)[i2];
        },
        backward(p3, s3) {
          const pickedMode = config.colorMode;
          const mc = mapColorType(p3, config.colorType);
          const comps = mc.getComponents(pickedMode);
          comps[i2] = s3;
          const c5 = createColor(appendAlphaComponent(removeAlphaComponent(comps), comps[3]), pickedMode, config.colorType);
          return mapColorType(c5, "int");
        }
      });
      return c4;
    });
  }
  function createHexController(doc, config) {
    const c4 = new TextController(doc, {
      parser: createColorStringParser("int"),
      props: ValueMap.fromObject({
        formatter: colorToHexRgbString
      }),
      value: createValue(IntColor.black()),
      viewProps: config.viewProps
    });
    connectValues({
      primary: config.value,
      secondary: c4.value,
      forward: (p3) => new IntColor(removeAlphaComponent(p3.getComponents()), p3.mode),
      backward: (p3, s3) => new IntColor(appendAlphaComponent(removeAlphaComponent(s3.getComponents(p3.mode)), p3.getComponents()[3]), p3.mode)
    });
    return [c4];
  }
  function isColorMode(mode) {
    return mode !== "hex";
  }
  var ColorTextsController = class {
    constructor(doc, config) {
      this.onModeSelectChange_ = this.onModeSelectChange_.bind(this);
      this.colorType_ = config.colorType;
      this.value = config.value;
      this.viewProps = config.viewProps;
      this.colorMode = createValue(this.value.rawValue.mode);
      this.ccs_ = this.createComponentControllers_(doc);
      this.view = new ColorTextsView(doc, {
        mode: this.colorMode,
        inputViews: [this.ccs_[0].view, this.ccs_[1].view, this.ccs_[2].view],
        viewProps: this.viewProps
      });
      this.view.modeSelectElement.addEventListener("change", this.onModeSelectChange_);
    }
    createComponentControllers_(doc) {
      const mode = this.colorMode.rawValue;
      if (isColorMode(mode)) {
        return createComponentControllers(doc, {
          colorMode: mode,
          colorType: this.colorType_,
          value: this.value,
          viewProps: this.viewProps
        });
      }
      return createHexController(doc, {
        value: this.value,
        viewProps: this.viewProps
      });
    }
    onModeSelectChange_(ev) {
      const selectElem = ev.currentTarget;
      this.colorMode.rawValue = selectElem.value;
      this.ccs_ = this.createComponentControllers_(this.view.element.ownerDocument);
      this.view.inputViews = this.ccs_.map((cc) => cc.view);
    }
  };
  var cn$9 = ClassName("hpl");
  var HPaletteView = class {
    constructor(doc, config) {
      this.onValueChange_ = this.onValueChange_.bind(this);
      this.value = config.value;
      this.value.emitter.on("change", this.onValueChange_);
      this.element = doc.createElement("div");
      this.element.classList.add(cn$9());
      config.viewProps.bindClassModifiers(this.element);
      config.viewProps.bindTabIndex(this.element);
      const colorElem = doc.createElement("div");
      colorElem.classList.add(cn$9("c"));
      this.element.appendChild(colorElem);
      const markerElem = doc.createElement("div");
      markerElem.classList.add(cn$9("m"));
      this.element.appendChild(markerElem);
      this.markerElem_ = markerElem;
      this.update_();
    }
    update_() {
      const c4 = this.value.rawValue;
      const [h3] = c4.getComponents("hsv");
      this.markerElem_.style.backgroundColor = colorToFunctionalRgbString(new IntColor([h3, 100, 100], "hsv"));
      const left = mapRange(h3, 0, 360, 0, 100);
      this.markerElem_.style.left = `${left}%`;
    }
    onValueChange_() {
      this.update_();
    }
  };
  var HPaletteController = class {
    constructor(doc, config) {
      this.onKeyDown_ = this.onKeyDown_.bind(this);
      this.onKeyUp_ = this.onKeyUp_.bind(this);
      this.onPointerDown_ = this.onPointerDown_.bind(this);
      this.onPointerMove_ = this.onPointerMove_.bind(this);
      this.onPointerUp_ = this.onPointerUp_.bind(this);
      this.value = config.value;
      this.viewProps = config.viewProps;
      this.view = new HPaletteView(doc, {
        value: this.value,
        viewProps: this.viewProps
      });
      this.ptHandler_ = new PointerHandler(this.view.element);
      this.ptHandler_.emitter.on("down", this.onPointerDown_);
      this.ptHandler_.emitter.on("move", this.onPointerMove_);
      this.ptHandler_.emitter.on("up", this.onPointerUp_);
      this.view.element.addEventListener("keydown", this.onKeyDown_);
      this.view.element.addEventListener("keyup", this.onKeyUp_);
    }
    handlePointerEvent_(d4, opts) {
      if (!d4.point) {
        return;
      }
      const hue = mapRange(constrainRange(d4.point.x, 0, d4.bounds.width), 0, d4.bounds.width, 0, 360);
      const c4 = this.value.rawValue;
      const [, s3, v3, a2] = c4.getComponents("hsv");
      this.value.setRawValue(new IntColor([hue, s3, v3, a2], "hsv"), opts);
    }
    onPointerDown_(ev) {
      this.handlePointerEvent_(ev.data, {
        forceEmit: false,
        last: false
      });
    }
    onPointerMove_(ev) {
      this.handlePointerEvent_(ev.data, {
        forceEmit: false,
        last: false
      });
    }
    onPointerUp_(ev) {
      this.handlePointerEvent_(ev.data, {
        forceEmit: true,
        last: true
      });
    }
    onKeyDown_(ev) {
      const step2 = getStepForKey(getKeyScaleForColor(false), getHorizontalStepKeys(ev));
      if (step2 === 0) {
        return;
      }
      const c4 = this.value.rawValue;
      const [h3, s3, v3, a2] = c4.getComponents("hsv");
      this.value.setRawValue(new IntColor([h3 + step2, s3, v3, a2], "hsv"), {
        forceEmit: false,
        last: false
      });
    }
    onKeyUp_(ev) {
      const step2 = getStepForKey(getKeyScaleForColor(false), getHorizontalStepKeys(ev));
      if (step2 === 0) {
        return;
      }
      this.value.setRawValue(this.value.rawValue, {
        forceEmit: true,
        last: true
      });
    }
  };
  var cn$8 = ClassName("svp");
  var CANVAS_RESOL = 64;
  var SvPaletteView = class {
    constructor(doc, config) {
      this.onValueChange_ = this.onValueChange_.bind(this);
      this.value = config.value;
      this.value.emitter.on("change", this.onValueChange_);
      this.element = doc.createElement("div");
      this.element.classList.add(cn$8());
      config.viewProps.bindClassModifiers(this.element);
      config.viewProps.bindTabIndex(this.element);
      const canvasElem = doc.createElement("canvas");
      canvasElem.height = CANVAS_RESOL;
      canvasElem.width = CANVAS_RESOL;
      canvasElem.classList.add(cn$8("c"));
      this.element.appendChild(canvasElem);
      this.canvasElement = canvasElem;
      const markerElem = doc.createElement("div");
      markerElem.classList.add(cn$8("m"));
      this.element.appendChild(markerElem);
      this.markerElem_ = markerElem;
      this.update_();
    }
    update_() {
      const ctx = getCanvasContext(this.canvasElement);
      if (!ctx) {
        return;
      }
      const c4 = this.value.rawValue;
      const hsvComps = c4.getComponents("hsv");
      const width = this.canvasElement.width;
      const height = this.canvasElement.height;
      const imgData = ctx.getImageData(0, 0, width, height);
      const data = imgData.data;
      for (let iy = 0; iy < height; iy++) {
        for (let ix = 0; ix < width; ix++) {
          const s3 = mapRange(ix, 0, width, 0, 100);
          const v3 = mapRange(iy, 0, height, 100, 0);
          const rgbComps = hsvToRgbInt(hsvComps[0], s3, v3);
          const i2 = (iy * width + ix) * 4;
          data[i2] = rgbComps[0];
          data[i2 + 1] = rgbComps[1];
          data[i2 + 2] = rgbComps[2];
          data[i2 + 3] = 255;
        }
      }
      ctx.putImageData(imgData, 0, 0);
      const left = mapRange(hsvComps[1], 0, 100, 0, 100);
      this.markerElem_.style.left = `${left}%`;
      const top = mapRange(hsvComps[2], 0, 100, 100, 0);
      this.markerElem_.style.top = `${top}%`;
    }
    onValueChange_() {
      this.update_();
    }
  };
  var SvPaletteController = class {
    constructor(doc, config) {
      this.onKeyDown_ = this.onKeyDown_.bind(this);
      this.onKeyUp_ = this.onKeyUp_.bind(this);
      this.onPointerDown_ = this.onPointerDown_.bind(this);
      this.onPointerMove_ = this.onPointerMove_.bind(this);
      this.onPointerUp_ = this.onPointerUp_.bind(this);
      this.value = config.value;
      this.viewProps = config.viewProps;
      this.view = new SvPaletteView(doc, {
        value: this.value,
        viewProps: this.viewProps
      });
      this.ptHandler_ = new PointerHandler(this.view.element);
      this.ptHandler_.emitter.on("down", this.onPointerDown_);
      this.ptHandler_.emitter.on("move", this.onPointerMove_);
      this.ptHandler_.emitter.on("up", this.onPointerUp_);
      this.view.element.addEventListener("keydown", this.onKeyDown_);
      this.view.element.addEventListener("keyup", this.onKeyUp_);
    }
    handlePointerEvent_(d4, opts) {
      if (!d4.point) {
        return;
      }
      const saturation = mapRange(d4.point.x, 0, d4.bounds.width, 0, 100);
      const value = mapRange(d4.point.y, 0, d4.bounds.height, 100, 0);
      const [h3, , , a2] = this.value.rawValue.getComponents("hsv");
      this.value.setRawValue(new IntColor([h3, saturation, value, a2], "hsv"), opts);
    }
    onPointerDown_(ev) {
      this.handlePointerEvent_(ev.data, {
        forceEmit: false,
        last: false
      });
    }
    onPointerMove_(ev) {
      this.handlePointerEvent_(ev.data, {
        forceEmit: false,
        last: false
      });
    }
    onPointerUp_(ev) {
      this.handlePointerEvent_(ev.data, {
        forceEmit: true,
        last: true
      });
    }
    onKeyDown_(ev) {
      if (isArrowKey(ev.key)) {
        ev.preventDefault();
      }
      const [h3, s3, v3, a2] = this.value.rawValue.getComponents("hsv");
      const keyScale = getKeyScaleForColor(false);
      const ds = getStepForKey(keyScale, getHorizontalStepKeys(ev));
      const dv = getStepForKey(keyScale, getVerticalStepKeys(ev));
      if (ds === 0 && dv === 0) {
        return;
      }
      this.value.setRawValue(new IntColor([h3, s3 + ds, v3 + dv, a2], "hsv"), {
        forceEmit: false,
        last: false
      });
    }
    onKeyUp_(ev) {
      const keyScale = getKeyScaleForColor(false);
      const ds = getStepForKey(keyScale, getHorizontalStepKeys(ev));
      const dv = getStepForKey(keyScale, getVerticalStepKeys(ev));
      if (ds === 0 && dv === 0) {
        return;
      }
      this.value.setRawValue(this.value.rawValue, {
        forceEmit: true,
        last: true
      });
    }
  };
  var ColorPickerController = class {
    constructor(doc, config) {
      this.value = config.value;
      this.viewProps = config.viewProps;
      this.hPaletteC_ = new HPaletteController(doc, {
        value: this.value,
        viewProps: this.viewProps
      });
      this.svPaletteC_ = new SvPaletteController(doc, {
        value: this.value,
        viewProps: this.viewProps
      });
      this.alphaIcs_ = config.supportsAlpha ? {
        palette: new APaletteController(doc, {
          value: this.value,
          viewProps: this.viewProps
        }),
        text: new NumberTextController(doc, {
          parser: parseNumber,
          props: ValueMap.fromObject({
            pointerScale: 0.01,
            keyScale: 0.1,
            formatter: createNumberFormatter(2)
          }),
          value: createValue(0, {
            constraint: new DefiniteRangeConstraint({ min: 0, max: 1 })
          }),
          viewProps: this.viewProps
        })
      } : null;
      if (this.alphaIcs_) {
        connectValues({
          primary: this.value,
          secondary: this.alphaIcs_.text.value,
          forward: (p3) => p3.getComponents()[3],
          backward: (p3, s3) => {
            const comps = p3.getComponents();
            comps[3] = s3;
            return new IntColor(comps, p3.mode);
          }
        });
      }
      this.textsC_ = new ColorTextsController(doc, {
        colorType: config.colorType,
        value: this.value,
        viewProps: this.viewProps
      });
      this.view = new ColorPickerView(doc, {
        alphaViews: this.alphaIcs_ ? {
          palette: this.alphaIcs_.palette.view,
          text: this.alphaIcs_.text.view
        } : null,
        hPaletteView: this.hPaletteC_.view,
        supportsAlpha: config.supportsAlpha,
        svPaletteView: this.svPaletteC_.view,
        textsView: this.textsC_.view,
        viewProps: this.viewProps
      });
    }
    get textsController() {
      return this.textsC_;
    }
  };
  var cn$7 = ClassName("colsw");
  var ColorSwatchView = class {
    constructor(doc, config) {
      this.onValueChange_ = this.onValueChange_.bind(this);
      config.value.emitter.on("change", this.onValueChange_);
      this.value = config.value;
      this.element = doc.createElement("div");
      this.element.classList.add(cn$7());
      config.viewProps.bindClassModifiers(this.element);
      const swatchElem = doc.createElement("div");
      swatchElem.classList.add(cn$7("sw"));
      this.element.appendChild(swatchElem);
      this.swatchElem_ = swatchElem;
      const buttonElem = doc.createElement("button");
      buttonElem.classList.add(cn$7("b"));
      config.viewProps.bindDisabled(buttonElem);
      this.element.appendChild(buttonElem);
      this.buttonElement = buttonElem;
      this.update_();
    }
    update_() {
      const value = this.value.rawValue;
      this.swatchElem_.style.backgroundColor = colorToHexRgbaString(value);
    }
    onValueChange_() {
      this.update_();
    }
  };
  var ColorSwatchController = class {
    constructor(doc, config) {
      this.value = config.value;
      this.viewProps = config.viewProps;
      this.view = new ColorSwatchView(doc, {
        value: this.value,
        viewProps: this.viewProps
      });
    }
  };
  var ColorController = class {
    constructor(doc, config) {
      this.onButtonBlur_ = this.onButtonBlur_.bind(this);
      this.onButtonClick_ = this.onButtonClick_.bind(this);
      this.onPopupChildBlur_ = this.onPopupChildBlur_.bind(this);
      this.onPopupChildKeydown_ = this.onPopupChildKeydown_.bind(this);
      this.value = config.value;
      this.viewProps = config.viewProps;
      this.foldable_ = Foldable.create(config.expanded);
      this.swatchC_ = new ColorSwatchController(doc, {
        value: this.value,
        viewProps: this.viewProps
      });
      const buttonElem = this.swatchC_.view.buttonElement;
      buttonElem.addEventListener("blur", this.onButtonBlur_);
      buttonElem.addEventListener("click", this.onButtonClick_);
      this.textC_ = new TextController(doc, {
        parser: config.parser,
        props: ValueMap.fromObject({
          formatter: config.formatter
        }),
        value: this.value,
        viewProps: this.viewProps
      });
      this.view = new ColorView(doc, {
        foldable: this.foldable_,
        pickerLayout: config.pickerLayout
      });
      this.view.swatchElement.appendChild(this.swatchC_.view.element);
      this.view.textElement.appendChild(this.textC_.view.element);
      this.popC_ = config.pickerLayout === "popup" ? new PopupController(doc, {
        viewProps: this.viewProps
      }) : null;
      const pickerC = new ColorPickerController(doc, {
        colorType: config.colorType,
        supportsAlpha: config.supportsAlpha,
        value: this.value,
        viewProps: this.viewProps
      });
      pickerC.view.allFocusableElements.forEach((elem) => {
        elem.addEventListener("blur", this.onPopupChildBlur_);
        elem.addEventListener("keydown", this.onPopupChildKeydown_);
      });
      this.pickerC_ = pickerC;
      if (this.popC_) {
        this.view.element.appendChild(this.popC_.view.element);
        this.popC_.view.element.appendChild(pickerC.view.element);
        connectValues({
          primary: this.foldable_.value("expanded"),
          secondary: this.popC_.shows,
          forward: (p3) => p3,
          backward: (_3, s3) => s3
        });
      } else if (this.view.pickerElement) {
        this.view.pickerElement.appendChild(this.pickerC_.view.element);
        bindFoldable(this.foldable_, this.view.pickerElement);
      }
    }
    get textController() {
      return this.textC_;
    }
    onButtonBlur_(e11) {
      if (!this.popC_) {
        return;
      }
      const elem = this.view.element;
      const nextTarget = forceCast(e11.relatedTarget);
      if (!nextTarget || !elem.contains(nextTarget)) {
        this.popC_.shows.rawValue = false;
      }
    }
    onButtonClick_() {
      this.foldable_.set("expanded", !this.foldable_.get("expanded"));
      if (this.foldable_.get("expanded")) {
        this.pickerC_.view.allFocusableElements[0].focus();
      }
    }
    onPopupChildBlur_(ev) {
      if (!this.popC_) {
        return;
      }
      const elem = this.popC_.view.element;
      const nextTarget = findNextTarget(ev);
      if (nextTarget && elem.contains(nextTarget)) {
        return;
      }
      if (nextTarget && nextTarget === this.swatchC_.view.buttonElement && !supportsTouch(elem.ownerDocument)) {
        return;
      }
      this.popC_.shows.rawValue = false;
    }
    onPopupChildKeydown_(ev) {
      if (this.popC_) {
        if (ev.key === "Escape") {
          this.popC_.shows.rawValue = false;
        }
      } else if (this.view.pickerElement) {
        if (ev.key === "Escape") {
          this.swatchC_.view.buttonElement.focus();
        }
      }
    }
  };
  function colorToRgbNumber(value) {
    return removeAlphaComponent(value.getComponents("rgb")).reduce((result, comp) => {
      return result << 8 | Math.floor(comp) & 255;
    }, 0);
  }
  function colorToRgbaNumber(value) {
    return value.getComponents("rgb").reduce((result, comp, index) => {
      const hex = Math.floor(index === 3 ? comp * 255 : comp) & 255;
      return result << 8 | hex;
    }, 0) >>> 0;
  }
  function numberToRgbColor(num) {
    return new IntColor([num >> 16 & 255, num >> 8 & 255, num & 255], "rgb");
  }
  function numberToRgbaColor(num) {
    return new IntColor([
      num >> 24 & 255,
      num >> 16 & 255,
      num >> 8 & 255,
      mapRange(num & 255, 0, 255, 0, 1)
    ], "rgb");
  }
  function colorFromRgbNumber(value) {
    if (typeof value !== "number") {
      return IntColor.black();
    }
    return numberToRgbColor(value);
  }
  function colorFromRgbaNumber(value) {
    if (typeof value !== "number") {
      return IntColor.black();
    }
    return numberToRgbaColor(value);
  }
  function isRgbColorComponent(obj, key) {
    if (typeof obj !== "object" || isEmpty(obj)) {
      return false;
    }
    return key in obj && typeof obj[key] === "number";
  }
  function isRgbColorObject(obj) {
    return isRgbColorComponent(obj, "r") && isRgbColorComponent(obj, "g") && isRgbColorComponent(obj, "b");
  }
  function isRgbaColorObject(obj) {
    return isRgbColorObject(obj) && isRgbColorComponent(obj, "a");
  }
  function isColorObject(obj) {
    return isRgbColorObject(obj);
  }
  function equalsColor(v1, v22) {
    if (v1.mode !== v22.mode) {
      return false;
    }
    if (v1.type !== v22.type) {
      return false;
    }
    const comps1 = v1.getComponents();
    const comps2 = v22.getComponents();
    for (let i2 = 0; i2 < comps1.length; i2++) {
      if (comps1[i2] !== comps2[i2]) {
        return false;
      }
    }
    return true;
  }
  function createColorComponentsFromRgbObject(obj) {
    return "a" in obj ? [obj.r, obj.g, obj.b, obj.a] : [obj.r, obj.g, obj.b];
  }
  function createColorStringWriter(format) {
    const stringify = findColorStringifier(format);
    return stringify ? (target, value) => {
      writePrimitive(target, stringify(value));
    } : null;
  }
  function createColorNumberWriter(supportsAlpha) {
    const colorToNumber = supportsAlpha ? colorToRgbaNumber : colorToRgbNumber;
    return (target, value) => {
      writePrimitive(target, colorToNumber(value));
    };
  }
  function writeRgbaColorObject(target, value, type) {
    const cc = mapColorType(value, type);
    const obj = cc.toRgbaObject();
    target.writeProperty("r", obj.r);
    target.writeProperty("g", obj.g);
    target.writeProperty("b", obj.b);
    target.writeProperty("a", obj.a);
  }
  function writeRgbColorObject(target, value, type) {
    const cc = mapColorType(value, type);
    const obj = cc.toRgbaObject();
    target.writeProperty("r", obj.r);
    target.writeProperty("g", obj.g);
    target.writeProperty("b", obj.b);
  }
  function createColorObjectWriter(supportsAlpha, type) {
    return (target, inValue) => {
      if (supportsAlpha) {
        writeRgbaColorObject(target, inValue, type);
      } else {
        writeRgbColorObject(target, inValue, type);
      }
    };
  }
  function shouldSupportAlpha$1(inputParams) {
    var _a;
    if ((_a = inputParams === null || inputParams === void 0 ? void 0 : inputParams.color) === null || _a === void 0 ? void 0 : _a.alpha) {
      return true;
    }
    return false;
  }
  function createFormatter$1(supportsAlpha) {
    return supportsAlpha ? (v3) => colorToHexRgbaString(v3, "0x") : (v3) => colorToHexRgbString(v3, "0x");
  }
  function isForColor(params2) {
    if ("color" in params2) {
      return true;
    }
    if (params2.view === "color") {
      return true;
    }
    return false;
  }
  var NumberColorInputPlugin = createPlugin({
    id: "input-color-number",
    type: "input",
    accept: (value, params2) => {
      if (typeof value !== "number") {
        return null;
      }
      if (!isForColor(params2)) {
        return null;
      }
      const result = parseColorInputParams(params2);
      return result ? {
        initialValue: value,
        params: Object.assign(Object.assign({}, result), { supportsAlpha: shouldSupportAlpha$1(params2) })
      } : null;
    },
    binding: {
      reader: (args) => {
        return args.params.supportsAlpha ? colorFromRgbaNumber : colorFromRgbNumber;
      },
      equals: equalsColor,
      writer: (args) => {
        return createColorNumberWriter(args.params.supportsAlpha);
      }
    },
    controller: (args) => {
      var _a, _b;
      return new ColorController(args.document, {
        colorType: "int",
        expanded: (_a = args.params.expanded) !== null && _a !== void 0 ? _a : false,
        formatter: createFormatter$1(args.params.supportsAlpha),
        parser: createColorStringParser("int"),
        pickerLayout: (_b = args.params.picker) !== null && _b !== void 0 ? _b : "popup",
        supportsAlpha: args.params.supportsAlpha,
        value: args.value,
        viewProps: args.viewProps
      });
    }
  });
  function colorFromObject(value, type) {
    if (!isColorObject(value)) {
      return mapColorType(IntColor.black(), type);
    }
    if (type === "int") {
      const comps = createColorComponentsFromRgbObject(value);
      return new IntColor(comps, "rgb");
    }
    if (type === "float") {
      const comps = createColorComponentsFromRgbObject(value);
      return new FloatColor(comps, "rgb");
    }
    return mapColorType(IntColor.black(), "int");
  }
  function shouldSupportAlpha(initialValue) {
    return isRgbaColorObject(initialValue);
  }
  function createColorObjectBindingReader(type) {
    return (value) => {
      const c4 = colorFromObject(value, type);
      return mapColorType(c4, "int");
    };
  }
  function createColorObjectFormatter(supportsAlpha, type) {
    return (value) => {
      if (supportsAlpha) {
        return colorToObjectRgbaString(value, type);
      }
      return colorToObjectRgbString(value, type);
    };
  }
  var ObjectColorInputPlugin = createPlugin({
    id: "input-color-object",
    type: "input",
    accept: (value, params2) => {
      var _a;
      if (!isColorObject(value)) {
        return null;
      }
      const result = parseColorInputParams(params2);
      return result ? {
        initialValue: value,
        params: Object.assign(Object.assign({}, result), { colorType: (_a = extractColorType(params2)) !== null && _a !== void 0 ? _a : "int" })
      } : null;
    },
    binding: {
      reader: (args) => createColorObjectBindingReader(args.params.colorType),
      equals: equalsColor,
      writer: (args) => createColorObjectWriter(shouldSupportAlpha(args.initialValue), args.params.colorType)
    },
    controller: (args) => {
      var _a, _b;
      const supportsAlpha = isRgbaColorObject(args.initialValue);
      return new ColorController(args.document, {
        colorType: args.params.colorType,
        expanded: (_a = args.params.expanded) !== null && _a !== void 0 ? _a : false,
        formatter: createColorObjectFormatter(supportsAlpha, args.params.colorType),
        parser: createColorStringParser("int"),
        pickerLayout: (_b = args.params.picker) !== null && _b !== void 0 ? _b : "popup",
        supportsAlpha,
        value: args.value,
        viewProps: args.viewProps
      });
    }
  });
  var StringColorInputPlugin = createPlugin({
    id: "input-color-string",
    type: "input",
    accept: (value, params2) => {
      if (typeof value !== "string") {
        return null;
      }
      if (params2.view === "text") {
        return null;
      }
      const format = detectStringColorFormat(value, extractColorType(params2));
      if (!format) {
        return null;
      }
      const stringifier = findColorStringifier(format);
      if (!stringifier) {
        return null;
      }
      const result = parseColorInputParams(params2);
      return result ? {
        initialValue: value,
        params: Object.assign(Object.assign({}, result), { format, stringifier })
      } : null;
    },
    binding: {
      reader: () => readIntColorString,
      equals: equalsColor,
      writer: (args) => {
        const writer = createColorStringWriter(args.params.format);
        if (!writer) {
          throw TpError.notBindable();
        }
        return writer;
      }
    },
    controller: (args) => {
      var _a, _b;
      return new ColorController(args.document, {
        colorType: args.params.format.type,
        expanded: (_a = args.params.expanded) !== null && _a !== void 0 ? _a : false,
        formatter: args.params.stringifier,
        parser: createColorStringParser("int"),
        pickerLayout: (_b = args.params.picker) !== null && _b !== void 0 ? _b : "popup",
        supportsAlpha: args.params.format.alpha,
        value: args.value,
        viewProps: args.viewProps
      });
    }
  });
  var PointNdConstraint = class {
    constructor(config) {
      this.components = config.components;
      this.asm_ = config.assembly;
    }
    constrain(value) {
      const comps = this.asm_.toComponents(value).map((comp, index) => {
        var _a, _b;
        return (_b = (_a = this.components[index]) === null || _a === void 0 ? void 0 : _a.constrain(comp)) !== null && _b !== void 0 ? _b : comp;
      });
      return this.asm_.fromComponents(comps);
    }
  };
  var cn$6 = ClassName("pndtxt");
  var PointNdTextView = class {
    constructor(doc, config) {
      this.textViews = config.textViews;
      this.element = doc.createElement("div");
      this.element.classList.add(cn$6());
      this.textViews.forEach((v3) => {
        const axisElem = doc.createElement("div");
        axisElem.classList.add(cn$6("a"));
        axisElem.appendChild(v3.element);
        this.element.appendChild(axisElem);
      });
    }
  };
  function createAxisController(doc, config, index) {
    return new NumberTextController(doc, {
      arrayPosition: index === 0 ? "fst" : index === config.axes.length - 1 ? "lst" : "mid",
      parser: config.parser,
      props: config.axes[index].textProps,
      value: createValue(0, {
        constraint: config.axes[index].constraint
      }),
      viewProps: config.viewProps
    });
  }
  var PointNdTextController = class {
    constructor(doc, config) {
      this.value = config.value;
      this.viewProps = config.viewProps;
      this.acs_ = config.axes.map((_3, index) => createAxisController(doc, config, index));
      this.acs_.forEach((c4, index) => {
        connectValues({
          primary: this.value,
          secondary: c4.value,
          forward: (p3) => config.assembly.toComponents(p3)[index],
          backward: (p3, s3) => {
            const comps = config.assembly.toComponents(p3);
            comps[index] = s3;
            return config.assembly.fromComponents(comps);
          }
        });
      });
      this.view = new PointNdTextView(doc, {
        textViews: this.acs_.map((ac) => ac.view)
      });
    }
    get textControllers() {
      return this.acs_;
    }
  };
  var SliderInputBindingApi = class extends BindingApi {
    get max() {
      return this.controller.valueController.sliderController.props.get("max");
    }
    set max(max) {
      this.controller.valueController.sliderController.props.set("max", max);
    }
    get min() {
      return this.controller.valueController.sliderController.props.get("min");
    }
    set min(max) {
      this.controller.valueController.sliderController.props.set("min", max);
    }
  };
  function createConstraint$4(params2, initialValue) {
    const constraints = [];
    const sc = createStepConstraint(params2, initialValue);
    if (sc) {
      constraints.push(sc);
    }
    const rc = createRangeConstraint(params2);
    if (rc) {
      constraints.push(rc);
    }
    const lc = createListConstraint(params2.options);
    if (lc) {
      constraints.push(lc);
    }
    return new CompositeConstraint(constraints);
  }
  var NumberInputPlugin = createPlugin({
    id: "input-number",
    type: "input",
    accept: (value, params2) => {
      if (typeof value !== "number") {
        return null;
      }
      const result = parseRecord(params2, (p3) => Object.assign(Object.assign({}, createNumberTextInputParamsParser(p3)), { options: p3.optional.custom(parseListOptions), readonly: p3.optional.constant(false) }));
      return result ? {
        initialValue: value,
        params: result
      } : null;
    },
    binding: {
      reader: (_args) => numberFromUnknown,
      constraint: (args) => createConstraint$4(args.params, args.initialValue),
      writer: (_args) => writePrimitive
    },
    controller: (args) => {
      const value = args.value;
      const c4 = args.constraint;
      const lc = c4 && findConstraint(c4, ListConstraint);
      if (lc) {
        return new ListController(args.document, {
          props: new ValueMap({
            options: lc.values.value("options")
          }),
          value,
          viewProps: args.viewProps
        });
      }
      const textPropsObj = createNumberTextPropsObject(args.params, value.rawValue);
      const drc = c4 && findConstraint(c4, DefiniteRangeConstraint);
      if (drc) {
        return new SliderTextController(args.document, Object.assign(Object.assign({}, createSliderTextProps(Object.assign(Object.assign({}, textPropsObj), { keyScale: createValue(textPropsObj.keyScale), max: drc.values.value("max"), min: drc.values.value("min") }))), { parser: parseNumber, value, viewProps: args.viewProps }));
      }
      return new NumberTextController(args.document, {
        parser: parseNumber,
        props: ValueMap.fromObject(textPropsObj),
        value,
        viewProps: args.viewProps
      });
    },
    api(args) {
      if (typeof args.controller.value.rawValue !== "number") {
        return null;
      }
      if (args.controller.valueController instanceof SliderTextController) {
        return new SliderInputBindingApi(args.controller);
      }
      if (args.controller.valueController instanceof ListController) {
        return new ListInputBindingApi(args.controller);
      }
      return null;
    }
  });
  var Point2d = class {
    constructor(x2 = 0, y3 = 0) {
      this.x = x2;
      this.y = y3;
    }
    getComponents() {
      return [this.x, this.y];
    }
    static isObject(obj) {
      if (isEmpty(obj)) {
        return false;
      }
      const x2 = obj.x;
      const y3 = obj.y;
      if (typeof x2 !== "number" || typeof y3 !== "number") {
        return false;
      }
      return true;
    }
    static equals(v1, v22) {
      return v1.x === v22.x && v1.y === v22.y;
    }
    toObject() {
      return {
        x: this.x,
        y: this.y
      };
    }
  };
  var Point2dAssembly = {
    toComponents: (p3) => p3.getComponents(),
    fromComponents: (comps) => new Point2d(...comps)
  };
  var cn$5 = ClassName("p2d");
  var Point2dView = class {
    constructor(doc, config) {
      this.element = doc.createElement("div");
      this.element.classList.add(cn$5());
      config.viewProps.bindClassModifiers(this.element);
      bindValue(config.expanded, valueToClassName(this.element, cn$5(void 0, "expanded")));
      const headElem = doc.createElement("div");
      headElem.classList.add(cn$5("h"));
      this.element.appendChild(headElem);
      const buttonElem = doc.createElement("button");
      buttonElem.classList.add(cn$5("b"));
      buttonElem.appendChild(createSvgIconElement(doc, "p2dpad"));
      config.viewProps.bindDisabled(buttonElem);
      headElem.appendChild(buttonElem);
      this.buttonElement = buttonElem;
      const textElem = doc.createElement("div");
      textElem.classList.add(cn$5("t"));
      headElem.appendChild(textElem);
      this.textElement = textElem;
      if (config.pickerLayout === "inline") {
        const pickerElem = doc.createElement("div");
        pickerElem.classList.add(cn$5("p"));
        this.element.appendChild(pickerElem);
        this.pickerElement = pickerElem;
      } else {
        this.pickerElement = null;
      }
    }
  };
  var cn$4 = ClassName("p2dp");
  var Point2dPickerView = class {
    constructor(doc, config) {
      this.onFoldableChange_ = this.onFoldableChange_.bind(this);
      this.onPropsChange_ = this.onPropsChange_.bind(this);
      this.onValueChange_ = this.onValueChange_.bind(this);
      this.props_ = config.props;
      this.props_.emitter.on("change", this.onPropsChange_);
      this.element = doc.createElement("div");
      this.element.classList.add(cn$4());
      if (config.layout === "popup") {
        this.element.classList.add(cn$4(void 0, "p"));
      }
      config.viewProps.bindClassModifiers(this.element);
      const padElem = doc.createElement("div");
      padElem.classList.add(cn$4("p"));
      config.viewProps.bindTabIndex(padElem);
      this.element.appendChild(padElem);
      this.padElement = padElem;
      const svgElem = doc.createElementNS(SVG_NS, "svg");
      svgElem.classList.add(cn$4("g"));
      this.padElement.appendChild(svgElem);
      this.svgElem_ = svgElem;
      const xAxisElem = doc.createElementNS(SVG_NS, "line");
      xAxisElem.classList.add(cn$4("ax"));
      xAxisElem.setAttributeNS(null, "x1", "0");
      xAxisElem.setAttributeNS(null, "y1", "50%");
      xAxisElem.setAttributeNS(null, "x2", "100%");
      xAxisElem.setAttributeNS(null, "y2", "50%");
      this.svgElem_.appendChild(xAxisElem);
      const yAxisElem = doc.createElementNS(SVG_NS, "line");
      yAxisElem.classList.add(cn$4("ax"));
      yAxisElem.setAttributeNS(null, "x1", "50%");
      yAxisElem.setAttributeNS(null, "y1", "0");
      yAxisElem.setAttributeNS(null, "x2", "50%");
      yAxisElem.setAttributeNS(null, "y2", "100%");
      this.svgElem_.appendChild(yAxisElem);
      const lineElem = doc.createElementNS(SVG_NS, "line");
      lineElem.classList.add(cn$4("l"));
      lineElem.setAttributeNS(null, "x1", "50%");
      lineElem.setAttributeNS(null, "y1", "50%");
      this.svgElem_.appendChild(lineElem);
      this.lineElem_ = lineElem;
      const markerElem = doc.createElement("div");
      markerElem.classList.add(cn$4("m"));
      this.padElement.appendChild(markerElem);
      this.markerElem_ = markerElem;
      config.value.emitter.on("change", this.onValueChange_);
      this.value = config.value;
      this.update_();
    }
    get allFocusableElements() {
      return [this.padElement];
    }
    update_() {
      const [x2, y3] = this.value.rawValue.getComponents();
      const max = this.props_.get("max");
      const px = mapRange(x2, -max, +max, 0, 100);
      const py = mapRange(y3, -max, +max, 0, 100);
      const ipy = this.props_.get("invertsY") ? 100 - py : py;
      this.lineElem_.setAttributeNS(null, "x2", `${px}%`);
      this.lineElem_.setAttributeNS(null, "y2", `${ipy}%`);
      this.markerElem_.style.left = `${px}%`;
      this.markerElem_.style.top = `${ipy}%`;
    }
    onValueChange_() {
      this.update_();
    }
    onPropsChange_() {
      this.update_();
    }
    onFoldableChange_() {
      this.update_();
    }
  };
  function computeOffset(ev, keyScales, invertsY) {
    return [
      getStepForKey(keyScales[0], getHorizontalStepKeys(ev)),
      getStepForKey(keyScales[1], getVerticalStepKeys(ev)) * (invertsY ? 1 : -1)
    ];
  }
  var Point2dPickerController = class {
    constructor(doc, config) {
      this.onPadKeyDown_ = this.onPadKeyDown_.bind(this);
      this.onPadKeyUp_ = this.onPadKeyUp_.bind(this);
      this.onPointerDown_ = this.onPointerDown_.bind(this);
      this.onPointerMove_ = this.onPointerMove_.bind(this);
      this.onPointerUp_ = this.onPointerUp_.bind(this);
      this.props = config.props;
      this.value = config.value;
      this.viewProps = config.viewProps;
      this.view = new Point2dPickerView(doc, {
        layout: config.layout,
        props: this.props,
        value: this.value,
        viewProps: this.viewProps
      });
      this.ptHandler_ = new PointerHandler(this.view.padElement);
      this.ptHandler_.emitter.on("down", this.onPointerDown_);
      this.ptHandler_.emitter.on("move", this.onPointerMove_);
      this.ptHandler_.emitter.on("up", this.onPointerUp_);
      this.view.padElement.addEventListener("keydown", this.onPadKeyDown_);
      this.view.padElement.addEventListener("keyup", this.onPadKeyUp_);
    }
    handlePointerEvent_(d4, opts) {
      if (!d4.point) {
        return;
      }
      const max = this.props.get("max");
      const px = mapRange(d4.point.x, 0, d4.bounds.width, -max, +max);
      const py = mapRange(this.props.get("invertsY") ? d4.bounds.height - d4.point.y : d4.point.y, 0, d4.bounds.height, -max, +max);
      this.value.setRawValue(new Point2d(px, py), opts);
    }
    onPointerDown_(ev) {
      this.handlePointerEvent_(ev.data, {
        forceEmit: false,
        last: false
      });
    }
    onPointerMove_(ev) {
      this.handlePointerEvent_(ev.data, {
        forceEmit: false,
        last: false
      });
    }
    onPointerUp_(ev) {
      this.handlePointerEvent_(ev.data, {
        forceEmit: true,
        last: true
      });
    }
    onPadKeyDown_(ev) {
      if (isArrowKey(ev.key)) {
        ev.preventDefault();
      }
      const [dx, dy] = computeOffset(ev, [this.props.get("xKeyScale"), this.props.get("yKeyScale")], this.props.get("invertsY"));
      if (dx === 0 && dy === 0) {
        return;
      }
      this.value.setRawValue(new Point2d(this.value.rawValue.x + dx, this.value.rawValue.y + dy), {
        forceEmit: false,
        last: false
      });
    }
    onPadKeyUp_(ev) {
      const [dx, dy] = computeOffset(ev, [this.props.get("xKeyScale"), this.props.get("yKeyScale")], this.props.get("invertsY"));
      if (dx === 0 && dy === 0) {
        return;
      }
      this.value.setRawValue(this.value.rawValue, {
        forceEmit: true,
        last: true
      });
    }
  };
  var Point2dController = class {
    constructor(doc, config) {
      var _a, _b;
      this.onPopupChildBlur_ = this.onPopupChildBlur_.bind(this);
      this.onPopupChildKeydown_ = this.onPopupChildKeydown_.bind(this);
      this.onPadButtonBlur_ = this.onPadButtonBlur_.bind(this);
      this.onPadButtonClick_ = this.onPadButtonClick_.bind(this);
      this.value = config.value;
      this.viewProps = config.viewProps;
      this.foldable_ = Foldable.create(config.expanded);
      this.popC_ = config.pickerLayout === "popup" ? new PopupController(doc, {
        viewProps: this.viewProps
      }) : null;
      const padC = new Point2dPickerController(doc, {
        layout: config.pickerLayout,
        props: new ValueMap({
          invertsY: createValue(config.invertsY),
          max: createValue(config.max),
          xKeyScale: config.axes[0].textProps.value("keyScale"),
          yKeyScale: config.axes[1].textProps.value("keyScale")
        }),
        value: this.value,
        viewProps: this.viewProps
      });
      padC.view.allFocusableElements.forEach((elem) => {
        elem.addEventListener("blur", this.onPopupChildBlur_);
        elem.addEventListener("keydown", this.onPopupChildKeydown_);
      });
      this.pickerC_ = padC;
      this.textC_ = new PointNdTextController(doc, {
        assembly: Point2dAssembly,
        axes: config.axes,
        parser: config.parser,
        value: this.value,
        viewProps: this.viewProps
      });
      this.view = new Point2dView(doc, {
        expanded: this.foldable_.value("expanded"),
        pickerLayout: config.pickerLayout,
        viewProps: this.viewProps
      });
      this.view.textElement.appendChild(this.textC_.view.element);
      (_a = this.view.buttonElement) === null || _a === void 0 ? void 0 : _a.addEventListener("blur", this.onPadButtonBlur_);
      (_b = this.view.buttonElement) === null || _b === void 0 ? void 0 : _b.addEventListener("click", this.onPadButtonClick_);
      if (this.popC_) {
        this.view.element.appendChild(this.popC_.view.element);
        this.popC_.view.element.appendChild(this.pickerC_.view.element);
        connectValues({
          primary: this.foldable_.value("expanded"),
          secondary: this.popC_.shows,
          forward: (p3) => p3,
          backward: (_3, s3) => s3
        });
      } else if (this.view.pickerElement) {
        this.view.pickerElement.appendChild(this.pickerC_.view.element);
        bindFoldable(this.foldable_, this.view.pickerElement);
      }
    }
    get textController() {
      return this.textC_;
    }
    onPadButtonBlur_(e11) {
      if (!this.popC_) {
        return;
      }
      const elem = this.view.element;
      const nextTarget = forceCast(e11.relatedTarget);
      if (!nextTarget || !elem.contains(nextTarget)) {
        this.popC_.shows.rawValue = false;
      }
    }
    onPadButtonClick_() {
      this.foldable_.set("expanded", !this.foldable_.get("expanded"));
      if (this.foldable_.get("expanded")) {
        this.pickerC_.view.allFocusableElements[0].focus();
      }
    }
    onPopupChildBlur_(ev) {
      if (!this.popC_) {
        return;
      }
      const elem = this.popC_.view.element;
      const nextTarget = findNextTarget(ev);
      if (nextTarget && elem.contains(nextTarget)) {
        return;
      }
      if (nextTarget && nextTarget === this.view.buttonElement && !supportsTouch(elem.ownerDocument)) {
        return;
      }
      this.popC_.shows.rawValue = false;
    }
    onPopupChildKeydown_(ev) {
      if (this.popC_) {
        if (ev.key === "Escape") {
          this.popC_.shows.rawValue = false;
        }
      } else if (this.view.pickerElement) {
        if (ev.key === "Escape") {
          this.view.buttonElement.focus();
        }
      }
    }
  };
  function point2dFromUnknown(value) {
    return Point2d.isObject(value) ? new Point2d(value.x, value.y) : new Point2d();
  }
  function writePoint2d(target, value) {
    target.writeProperty("x", value.x);
    target.writeProperty("y", value.y);
  }
  function createConstraint$3(params2, initialValue) {
    return new PointNdConstraint({
      assembly: Point2dAssembly,
      components: [
        createDimensionConstraint(Object.assign(Object.assign({}, params2), params2.x), initialValue.x),
        createDimensionConstraint(Object.assign(Object.assign({}, params2), params2.y), initialValue.y)
      ]
    });
  }
  function getSuitableMaxDimensionValue(params2, rawValue) {
    var _a, _b;
    if (!isEmpty(params2.min) || !isEmpty(params2.max)) {
      return Math.max(Math.abs((_a = params2.min) !== null && _a !== void 0 ? _a : 0), Math.abs((_b = params2.max) !== null && _b !== void 0 ? _b : 0));
    }
    const step2 = getSuitableKeyScale(params2);
    return Math.max(Math.abs(step2) * 10, Math.abs(rawValue) * 10);
  }
  function getSuitableMax(params2, initialValue) {
    var _a, _b;
    const xr = getSuitableMaxDimensionValue(deepMerge(params2, (_a = params2.x) !== null && _a !== void 0 ? _a : {}), initialValue.x);
    const yr = getSuitableMaxDimensionValue(deepMerge(params2, (_b = params2.y) !== null && _b !== void 0 ? _b : {}), initialValue.y);
    return Math.max(xr, yr);
  }
  function shouldInvertY(params2) {
    if (!("y" in params2)) {
      return false;
    }
    const yParams = params2.y;
    if (!yParams) {
      return false;
    }
    return "inverted" in yParams ? !!yParams.inverted : false;
  }
  var Point2dInputPlugin = createPlugin({
    id: "input-point2d",
    type: "input",
    accept: (value, params2) => {
      if (!Point2d.isObject(value)) {
        return null;
      }
      const result = parseRecord(params2, (p3) => Object.assign(Object.assign({}, createPointDimensionParser(p3)), { expanded: p3.optional.boolean, picker: p3.optional.custom(parsePickerLayout), readonly: p3.optional.constant(false), x: p3.optional.custom(parsePointDimensionParams), y: p3.optional.object(Object.assign(Object.assign({}, createPointDimensionParser(p3)), { inverted: p3.optional.boolean })) }));
      return result ? {
        initialValue: value,
        params: result
      } : null;
    },
    binding: {
      reader: () => point2dFromUnknown,
      constraint: (args) => createConstraint$3(args.params, args.initialValue),
      equals: Point2d.equals,
      writer: () => writePoint2d
    },
    controller: (args) => {
      var _a, _b;
      const doc = args.document;
      const value = args.value;
      const c4 = args.constraint;
      const dParams = [args.params.x, args.params.y];
      return new Point2dController(doc, {
        axes: value.rawValue.getComponents().map((comp, i2) => {
          var _a2;
          return createPointAxis({
            constraint: c4.components[i2],
            initialValue: comp,
            params: deepMerge(args.params, (_a2 = dParams[i2]) !== null && _a2 !== void 0 ? _a2 : {})
          });
        }),
        expanded: (_a = args.params.expanded) !== null && _a !== void 0 ? _a : false,
        invertsY: shouldInvertY(args.params),
        max: getSuitableMax(args.params, value.rawValue),
        parser: parseNumber,
        pickerLayout: (_b = args.params.picker) !== null && _b !== void 0 ? _b : "popup",
        value,
        viewProps: args.viewProps
      });
    }
  });
  var Point3d = class {
    constructor(x2 = 0, y3 = 0, z2 = 0) {
      this.x = x2;
      this.y = y3;
      this.z = z2;
    }
    getComponents() {
      return [this.x, this.y, this.z];
    }
    static isObject(obj) {
      if (isEmpty(obj)) {
        return false;
      }
      const x2 = obj.x;
      const y3 = obj.y;
      const z2 = obj.z;
      if (typeof x2 !== "number" || typeof y3 !== "number" || typeof z2 !== "number") {
        return false;
      }
      return true;
    }
    static equals(v1, v22) {
      return v1.x === v22.x && v1.y === v22.y && v1.z === v22.z;
    }
    toObject() {
      return {
        x: this.x,
        y: this.y,
        z: this.z
      };
    }
  };
  var Point3dAssembly = {
    toComponents: (p3) => p3.getComponents(),
    fromComponents: (comps) => new Point3d(...comps)
  };
  function point3dFromUnknown(value) {
    return Point3d.isObject(value) ? new Point3d(value.x, value.y, value.z) : new Point3d();
  }
  function writePoint3d(target, value) {
    target.writeProperty("x", value.x);
    target.writeProperty("y", value.y);
    target.writeProperty("z", value.z);
  }
  function createConstraint$2(params2, initialValue) {
    return new PointNdConstraint({
      assembly: Point3dAssembly,
      components: [
        createDimensionConstraint(Object.assign(Object.assign({}, params2), params2.x), initialValue.x),
        createDimensionConstraint(Object.assign(Object.assign({}, params2), params2.y), initialValue.y),
        createDimensionConstraint(Object.assign(Object.assign({}, params2), params2.z), initialValue.z)
      ]
    });
  }
  var Point3dInputPlugin = createPlugin({
    id: "input-point3d",
    type: "input",
    accept: (value, params2) => {
      if (!Point3d.isObject(value)) {
        return null;
      }
      const result = parseRecord(params2, (p3) => Object.assign(Object.assign({}, createPointDimensionParser(p3)), { readonly: p3.optional.constant(false), x: p3.optional.custom(parsePointDimensionParams), y: p3.optional.custom(parsePointDimensionParams), z: p3.optional.custom(parsePointDimensionParams) }));
      return result ? {
        initialValue: value,
        params: result
      } : null;
    },
    binding: {
      reader: (_args) => point3dFromUnknown,
      constraint: (args) => createConstraint$2(args.params, args.initialValue),
      equals: Point3d.equals,
      writer: (_args) => writePoint3d
    },
    controller: (args) => {
      const value = args.value;
      const c4 = args.constraint;
      const dParams = [args.params.x, args.params.y, args.params.z];
      return new PointNdTextController(args.document, {
        assembly: Point3dAssembly,
        axes: value.rawValue.getComponents().map((comp, i2) => {
          var _a;
          return createPointAxis({
            constraint: c4.components[i2],
            initialValue: comp,
            params: deepMerge(args.params, (_a = dParams[i2]) !== null && _a !== void 0 ? _a : {})
          });
        }),
        parser: parseNumber,
        value,
        viewProps: args.viewProps
      });
    }
  });
  var Point4d = class {
    constructor(x2 = 0, y3 = 0, z2 = 0, w2 = 0) {
      this.x = x2;
      this.y = y3;
      this.z = z2;
      this.w = w2;
    }
    getComponents() {
      return [this.x, this.y, this.z, this.w];
    }
    static isObject(obj) {
      if (isEmpty(obj)) {
        return false;
      }
      const x2 = obj.x;
      const y3 = obj.y;
      const z2 = obj.z;
      const w2 = obj.w;
      if (typeof x2 !== "number" || typeof y3 !== "number" || typeof z2 !== "number" || typeof w2 !== "number") {
        return false;
      }
      return true;
    }
    static equals(v1, v22) {
      return v1.x === v22.x && v1.y === v22.y && v1.z === v22.z && v1.w === v22.w;
    }
    toObject() {
      return {
        x: this.x,
        y: this.y,
        z: this.z,
        w: this.w
      };
    }
  };
  var Point4dAssembly = {
    toComponents: (p3) => p3.getComponents(),
    fromComponents: (comps) => new Point4d(...comps)
  };
  function point4dFromUnknown(value) {
    return Point4d.isObject(value) ? new Point4d(value.x, value.y, value.z, value.w) : new Point4d();
  }
  function writePoint4d(target, value) {
    target.writeProperty("x", value.x);
    target.writeProperty("y", value.y);
    target.writeProperty("z", value.z);
    target.writeProperty("w", value.w);
  }
  function createConstraint$1(params2, initialValue) {
    return new PointNdConstraint({
      assembly: Point4dAssembly,
      components: [
        createDimensionConstraint(Object.assign(Object.assign({}, params2), params2.x), initialValue.x),
        createDimensionConstraint(Object.assign(Object.assign({}, params2), params2.y), initialValue.y),
        createDimensionConstraint(Object.assign(Object.assign({}, params2), params2.z), initialValue.z),
        createDimensionConstraint(Object.assign(Object.assign({}, params2), params2.w), initialValue.w)
      ]
    });
  }
  var Point4dInputPlugin = createPlugin({
    id: "input-point4d",
    type: "input",
    accept: (value, params2) => {
      if (!Point4d.isObject(value)) {
        return null;
      }
      const result = parseRecord(params2, (p3) => Object.assign(Object.assign({}, createPointDimensionParser(p3)), { readonly: p3.optional.constant(false), w: p3.optional.custom(parsePointDimensionParams), x: p3.optional.custom(parsePointDimensionParams), y: p3.optional.custom(parsePointDimensionParams), z: p3.optional.custom(parsePointDimensionParams) }));
      return result ? {
        initialValue: value,
        params: result
      } : null;
    },
    binding: {
      reader: (_args) => point4dFromUnknown,
      constraint: (args) => createConstraint$1(args.params, args.initialValue),
      equals: Point4d.equals,
      writer: (_args) => writePoint4d
    },
    controller: (args) => {
      const value = args.value;
      const c4 = args.constraint;
      const dParams = [
        args.params.x,
        args.params.y,
        args.params.z,
        args.params.w
      ];
      return new PointNdTextController(args.document, {
        assembly: Point4dAssembly,
        axes: value.rawValue.getComponents().map((comp, i2) => {
          var _a;
          return createPointAxis({
            constraint: c4.components[i2],
            initialValue: comp,
            params: deepMerge(args.params, (_a = dParams[i2]) !== null && _a !== void 0 ? _a : {})
          });
        }),
        parser: parseNumber,
        value,
        viewProps: args.viewProps
      });
    }
  });
  function createConstraint(params2) {
    const constraints = [];
    const lc = createListConstraint(params2.options);
    if (lc) {
      constraints.push(lc);
    }
    return new CompositeConstraint(constraints);
  }
  var StringInputPlugin = createPlugin({
    id: "input-string",
    type: "input",
    accept: (value, params2) => {
      if (typeof value !== "string") {
        return null;
      }
      const result = parseRecord(params2, (p3) => ({
        readonly: p3.optional.constant(false),
        options: p3.optional.custom(parseListOptions)
      }));
      return result ? {
        initialValue: value,
        params: result
      } : null;
    },
    binding: {
      reader: (_args) => stringFromUnknown,
      constraint: (args) => createConstraint(args.params),
      writer: (_args) => writePrimitive
    },
    controller: (args) => {
      const doc = args.document;
      const value = args.value;
      const c4 = args.constraint;
      const lc = c4 && findConstraint(c4, ListConstraint);
      if (lc) {
        return new ListController(doc, {
          props: new ValueMap({
            options: lc.values.value("options")
          }),
          value,
          viewProps: args.viewProps
        });
      }
      return new TextController(doc, {
        parser: (v3) => v3,
        props: ValueMap.fromObject({
          formatter: formatString
        }),
        value,
        viewProps: args.viewProps
      });
    },
    api(args) {
      if (typeof args.controller.value.rawValue !== "string") {
        return null;
      }
      if (args.controller.valueController instanceof ListController) {
        return new ListInputBindingApi(args.controller);
      }
      return null;
    }
  });
  var Constants = {
    monitor: {
      defaultInterval: 200,
      defaultRows: 3
    }
  };
  var cn$3 = ClassName("mll");
  var MultiLogView = class {
    constructor(doc, config) {
      this.onValueUpdate_ = this.onValueUpdate_.bind(this);
      this.formatter_ = config.formatter;
      this.element = doc.createElement("div");
      this.element.classList.add(cn$3());
      config.viewProps.bindClassModifiers(this.element);
      const textareaElem = doc.createElement("textarea");
      textareaElem.classList.add(cn$3("i"));
      textareaElem.style.height = `calc(var(${getCssVar("containerUnitSize")}) * ${config.rows})`;
      textareaElem.readOnly = true;
      config.viewProps.bindDisabled(textareaElem);
      this.element.appendChild(textareaElem);
      this.textareaElem_ = textareaElem;
      config.value.emitter.on("change", this.onValueUpdate_);
      this.value = config.value;
      this.update_();
    }
    update_() {
      const elem = this.textareaElem_;
      const shouldScroll = elem.scrollTop === elem.scrollHeight - elem.clientHeight;
      const lines = [];
      this.value.rawValue.forEach((value) => {
        if (value !== void 0) {
          lines.push(this.formatter_(value));
        }
      });
      elem.textContent = lines.join("\n");
      if (shouldScroll) {
        elem.scrollTop = elem.scrollHeight;
      }
    }
    onValueUpdate_() {
      this.update_();
    }
  };
  var MultiLogController = class {
    constructor(doc, config) {
      this.value = config.value;
      this.viewProps = config.viewProps;
      this.view = new MultiLogView(doc, {
        formatter: config.formatter,
        rows: config.rows,
        value: this.value,
        viewProps: this.viewProps
      });
    }
  };
  var cn$2 = ClassName("sgl");
  var SingleLogView = class {
    constructor(doc, config) {
      this.onValueUpdate_ = this.onValueUpdate_.bind(this);
      this.formatter_ = config.formatter;
      this.element = doc.createElement("div");
      this.element.classList.add(cn$2());
      config.viewProps.bindClassModifiers(this.element);
      const inputElem = doc.createElement("input");
      inputElem.classList.add(cn$2("i"));
      inputElem.readOnly = true;
      inputElem.type = "text";
      config.viewProps.bindDisabled(inputElem);
      this.element.appendChild(inputElem);
      this.inputElement = inputElem;
      config.value.emitter.on("change", this.onValueUpdate_);
      this.value = config.value;
      this.update_();
    }
    update_() {
      const values = this.value.rawValue;
      const lastValue = values[values.length - 1];
      this.inputElement.value = lastValue !== void 0 ? this.formatter_(lastValue) : "";
    }
    onValueUpdate_() {
      this.update_();
    }
  };
  var SingleLogController = class {
    constructor(doc, config) {
      this.value = config.value;
      this.viewProps = config.viewProps;
      this.view = new SingleLogView(doc, {
        formatter: config.formatter,
        value: this.value,
        viewProps: this.viewProps
      });
    }
  };
  var BooleanMonitorPlugin = createPlugin({
    id: "monitor-bool",
    type: "monitor",
    accept: (value, params2) => {
      if (typeof value !== "boolean") {
        return null;
      }
      const result = parseRecord(params2, (p3) => ({
        readonly: p3.required.constant(true),
        rows: p3.optional.number
      }));
      return result ? {
        initialValue: value,
        params: result
      } : null;
    },
    binding: {
      reader: (_args) => boolFromUnknown
    },
    controller: (args) => {
      var _a;
      if (args.value.rawValue.length === 1) {
        return new SingleLogController(args.document, {
          formatter: BooleanFormatter,
          value: args.value,
          viewProps: args.viewProps
        });
      }
      return new MultiLogController(args.document, {
        formatter: BooleanFormatter,
        rows: (_a = args.params.rows) !== null && _a !== void 0 ? _a : Constants.monitor.defaultRows,
        value: args.value,
        viewProps: args.viewProps
      });
    }
  });
  var GraphLogMonitorBindingApi = class extends BindingApi {
    get max() {
      return this.controller.valueController.props.get("max");
    }
    set max(max) {
      this.controller.valueController.props.set("max", max);
    }
    get min() {
      return this.controller.valueController.props.get("min");
    }
    set min(min) {
      this.controller.valueController.props.set("min", min);
    }
  };
  var cn$1 = ClassName("grl");
  var GraphLogView = class {
    constructor(doc, config) {
      this.onCursorChange_ = this.onCursorChange_.bind(this);
      this.onValueUpdate_ = this.onValueUpdate_.bind(this);
      this.element = doc.createElement("div");
      this.element.classList.add(cn$1());
      config.viewProps.bindClassModifiers(this.element);
      this.formatter_ = config.formatter;
      this.props_ = config.props;
      this.cursor_ = config.cursor;
      this.cursor_.emitter.on("change", this.onCursorChange_);
      const svgElem = doc.createElementNS(SVG_NS, "svg");
      svgElem.classList.add(cn$1("g"));
      svgElem.style.height = `calc(var(${getCssVar("containerUnitSize")}) * ${config.rows})`;
      this.element.appendChild(svgElem);
      this.svgElem_ = svgElem;
      const lineElem = doc.createElementNS(SVG_NS, "polyline");
      this.svgElem_.appendChild(lineElem);
      this.lineElem_ = lineElem;
      const tooltipElem = doc.createElement("div");
      tooltipElem.classList.add(cn$1("t"), ClassName("tt")());
      this.element.appendChild(tooltipElem);
      this.tooltipElem_ = tooltipElem;
      config.value.emitter.on("change", this.onValueUpdate_);
      this.value = config.value;
      this.update_();
    }
    get graphElement() {
      return this.svgElem_;
    }
    update_() {
      const { clientWidth: w2, clientHeight: h3 } = this.element;
      const maxIndex = this.value.rawValue.length - 1;
      const min = this.props_.get("min");
      const max = this.props_.get("max");
      const points = [];
      this.value.rawValue.forEach((v3, index) => {
        if (v3 === void 0) {
          return;
        }
        const x2 = mapRange(index, 0, maxIndex, 0, w2);
        const y3 = mapRange(v3, min, max, h3, 0);
        points.push([x2, y3].join(","));
      });
      this.lineElem_.setAttributeNS(null, "points", points.join(" "));
      const tooltipElem = this.tooltipElem_;
      const value = this.value.rawValue[this.cursor_.rawValue];
      if (value === void 0) {
        tooltipElem.classList.remove(cn$1("t", "a"));
        return;
      }
      const tx = mapRange(this.cursor_.rawValue, 0, maxIndex, 0, w2);
      const ty = mapRange(value, min, max, h3, 0);
      tooltipElem.style.left = `${tx}px`;
      tooltipElem.style.top = `${ty}px`;
      tooltipElem.textContent = `${this.formatter_(value)}`;
      if (!tooltipElem.classList.contains(cn$1("t", "a"))) {
        tooltipElem.classList.add(cn$1("t", "a"), cn$1("t", "in"));
        forceReflow(tooltipElem);
        tooltipElem.classList.remove(cn$1("t", "in"));
      }
    }
    onValueUpdate_() {
      this.update_();
    }
    onCursorChange_() {
      this.update_();
    }
  };
  var GraphLogController = class {
    constructor(doc, config) {
      this.onGraphMouseMove_ = this.onGraphMouseMove_.bind(this);
      this.onGraphMouseLeave_ = this.onGraphMouseLeave_.bind(this);
      this.onGraphPointerDown_ = this.onGraphPointerDown_.bind(this);
      this.onGraphPointerMove_ = this.onGraphPointerMove_.bind(this);
      this.onGraphPointerUp_ = this.onGraphPointerUp_.bind(this);
      this.props = config.props;
      this.value = config.value;
      this.viewProps = config.viewProps;
      this.cursor_ = createValue(-1);
      this.view = new GraphLogView(doc, {
        cursor: this.cursor_,
        formatter: config.formatter,
        rows: config.rows,
        props: this.props,
        value: this.value,
        viewProps: this.viewProps
      });
      if (!supportsTouch(doc)) {
        this.view.element.addEventListener("mousemove", this.onGraphMouseMove_);
        this.view.element.addEventListener("mouseleave", this.onGraphMouseLeave_);
      } else {
        const ph = new PointerHandler(this.view.element);
        ph.emitter.on("down", this.onGraphPointerDown_);
        ph.emitter.on("move", this.onGraphPointerMove_);
        ph.emitter.on("up", this.onGraphPointerUp_);
      }
    }
    importProps(state) {
      return importBladeState(state, null, (p3) => ({
        max: p3.required.number,
        min: p3.required.number
      }), (result) => {
        this.props.set("max", result.max);
        this.props.set("min", result.min);
        return true;
      });
    }
    exportProps() {
      return exportBladeState(null, {
        max: this.props.get("max"),
        min: this.props.get("min")
      });
    }
    onGraphMouseLeave_() {
      this.cursor_.rawValue = -1;
    }
    onGraphMouseMove_(ev) {
      const { clientWidth: w2 } = this.view.element;
      this.cursor_.rawValue = Math.floor(mapRange(ev.offsetX, 0, w2, 0, this.value.rawValue.length));
    }
    onGraphPointerDown_(ev) {
      this.onGraphPointerMove_(ev);
    }
    onGraphPointerMove_(ev) {
      if (!ev.data.point) {
        this.cursor_.rawValue = -1;
        return;
      }
      this.cursor_.rawValue = Math.floor(mapRange(ev.data.point.x, 0, ev.data.bounds.width, 0, this.value.rawValue.length));
    }
    onGraphPointerUp_() {
      this.cursor_.rawValue = -1;
    }
  };
  function createFormatter(params2) {
    return !isEmpty(params2.format) ? params2.format : createNumberFormatter(2);
  }
  function createTextMonitor(args) {
    var _a;
    if (args.value.rawValue.length === 1) {
      return new SingleLogController(args.document, {
        formatter: createFormatter(args.params),
        value: args.value,
        viewProps: args.viewProps
      });
    }
    return new MultiLogController(args.document, {
      formatter: createFormatter(args.params),
      rows: (_a = args.params.rows) !== null && _a !== void 0 ? _a : Constants.monitor.defaultRows,
      value: args.value,
      viewProps: args.viewProps
    });
  }
  function createGraphMonitor(args) {
    var _a, _b, _c;
    return new GraphLogController(args.document, {
      formatter: createFormatter(args.params),
      rows: (_a = args.params.rows) !== null && _a !== void 0 ? _a : Constants.monitor.defaultRows,
      props: ValueMap.fromObject({
        max: (_b = args.params.max) !== null && _b !== void 0 ? _b : 100,
        min: (_c = args.params.min) !== null && _c !== void 0 ? _c : 0
      }),
      value: args.value,
      viewProps: args.viewProps
    });
  }
  function shouldShowGraph(params2) {
    return params2.view === "graph";
  }
  var NumberMonitorPlugin = createPlugin({
    id: "monitor-number",
    type: "monitor",
    accept: (value, params2) => {
      if (typeof value !== "number") {
        return null;
      }
      const result = parseRecord(params2, (p3) => ({
        format: p3.optional.function,
        max: p3.optional.number,
        min: p3.optional.number,
        readonly: p3.required.constant(true),
        rows: p3.optional.number,
        view: p3.optional.string
      }));
      return result ? {
        initialValue: value,
        params: result
      } : null;
    },
    binding: {
      defaultBufferSize: (params2) => shouldShowGraph(params2) ? 64 : 1,
      reader: (_args) => numberFromUnknown
    },
    controller: (args) => {
      if (shouldShowGraph(args.params)) {
        return createGraphMonitor(args);
      }
      return createTextMonitor(args);
    },
    api: (args) => {
      if (args.controller.valueController instanceof GraphLogController) {
        return new GraphLogMonitorBindingApi(args.controller);
      }
      return null;
    }
  });
  var StringMonitorPlugin = createPlugin({
    id: "monitor-string",
    type: "monitor",
    accept: (value, params2) => {
      if (typeof value !== "string") {
        return null;
      }
      const result = parseRecord(params2, (p3) => ({
        multiline: p3.optional.boolean,
        readonly: p3.required.constant(true),
        rows: p3.optional.number
      }));
      return result ? {
        initialValue: value,
        params: result
      } : null;
    },
    binding: {
      reader: (_args) => stringFromUnknown
    },
    controller: (args) => {
      var _a;
      const value = args.value;
      const multiline = value.rawValue.length > 1 || args.params.multiline;
      if (multiline) {
        return new MultiLogController(args.document, {
          formatter: formatString,
          rows: (_a = args.params.rows) !== null && _a !== void 0 ? _a : Constants.monitor.defaultRows,
          value,
          viewProps: args.viewProps
        });
      }
      return new SingleLogController(args.document, {
        formatter: formatString,
        value,
        viewProps: args.viewProps
      });
    }
  });
  var BladeApiCache = class {
    constructor() {
      this.map_ = /* @__PURE__ */ new Map();
    }
    get(bc) {
      var _a;
      return (_a = this.map_.get(bc)) !== null && _a !== void 0 ? _a : null;
    }
    has(bc) {
      return this.map_.has(bc);
    }
    add(bc, api) {
      this.map_.set(bc, api);
      bc.viewProps.handleDispose(() => {
        this.map_.delete(bc);
      });
      return api;
    }
  };
  var ReadWriteBinding = class {
    constructor(config) {
      this.target = config.target;
      this.reader_ = config.reader;
      this.writer_ = config.writer;
    }
    read() {
      return this.reader_(this.target.read());
    }
    write(value) {
      this.writer_(this.target, value);
    }
    inject(value) {
      this.write(this.reader_(value));
    }
  };
  function createInputBindingController(plugin, args) {
    var _a;
    const result = plugin.accept(args.target.read(), args.params);
    if (isEmpty(result)) {
      return null;
    }
    const valueArgs = {
      target: args.target,
      initialValue: result.initialValue,
      params: result.params
    };
    const params2 = parseRecord(args.params, (p3) => ({
      disabled: p3.optional.boolean,
      hidden: p3.optional.boolean,
      label: p3.optional.string,
      tag: p3.optional.string
    }));
    const reader = plugin.binding.reader(valueArgs);
    const constraint = plugin.binding.constraint ? plugin.binding.constraint(valueArgs) : void 0;
    const binding = new ReadWriteBinding({
      reader,
      target: args.target,
      writer: plugin.binding.writer(valueArgs)
    });
    const value = new InputBindingValue(createValue(reader(result.initialValue), {
      constraint,
      equals: plugin.binding.equals
    }), binding);
    const controller = plugin.controller({
      constraint,
      document: args.document,
      initialValue: result.initialValue,
      params: result.params,
      value,
      viewProps: ViewProps.create({
        disabled: params2 === null || params2 === void 0 ? void 0 : params2.disabled,
        hidden: params2 === null || params2 === void 0 ? void 0 : params2.hidden
      })
    });
    return new InputBindingController(args.document, {
      blade: createBlade(),
      props: ValueMap.fromObject({
        label: "label" in args.params ? (_a = params2 === null || params2 === void 0 ? void 0 : params2.label) !== null && _a !== void 0 ? _a : null : args.target.key
      }),
      tag: params2 === null || params2 === void 0 ? void 0 : params2.tag,
      value,
      valueController: controller
    });
  }
  var ReadonlyBinding = class {
    constructor(config) {
      this.target = config.target;
      this.reader_ = config.reader;
    }
    read() {
      return this.reader_(this.target.read());
    }
  };
  function createTicker(document2, interval) {
    return interval === 0 ? new ManualTicker() : new IntervalTicker(document2, interval !== null && interval !== void 0 ? interval : Constants.monitor.defaultInterval);
  }
  function createMonitorBindingController(plugin, args) {
    var _a, _b, _c;
    const result = plugin.accept(args.target.read(), args.params);
    if (isEmpty(result)) {
      return null;
    }
    const bindingArgs = {
      target: args.target,
      initialValue: result.initialValue,
      params: result.params
    };
    const params2 = parseRecord(args.params, (p3) => ({
      bufferSize: p3.optional.number,
      disabled: p3.optional.boolean,
      hidden: p3.optional.boolean,
      interval: p3.optional.number,
      label: p3.optional.string
    }));
    const reader = plugin.binding.reader(bindingArgs);
    const bufferSize = (_b = (_a = params2 === null || params2 === void 0 ? void 0 : params2.bufferSize) !== null && _a !== void 0 ? _a : plugin.binding.defaultBufferSize && plugin.binding.defaultBufferSize(result.params)) !== null && _b !== void 0 ? _b : 1;
    const value = new MonitorBindingValue({
      binding: new ReadonlyBinding({
        reader,
        target: args.target
      }),
      bufferSize,
      ticker: createTicker(args.document, params2 === null || params2 === void 0 ? void 0 : params2.interval)
    });
    const controller = plugin.controller({
      document: args.document,
      params: result.params,
      value,
      viewProps: ViewProps.create({
        disabled: params2 === null || params2 === void 0 ? void 0 : params2.disabled,
        hidden: params2 === null || params2 === void 0 ? void 0 : params2.hidden
      })
    });
    controller.viewProps.bindDisabled(value.ticker);
    controller.viewProps.handleDispose(() => {
      value.ticker.dispose();
    });
    return new MonitorBindingController(args.document, {
      blade: createBlade(),
      props: ValueMap.fromObject({
        label: "label" in args.params ? (_c = params2 === null || params2 === void 0 ? void 0 : params2.label) !== null && _c !== void 0 ? _c : null : args.target.key
      }),
      value,
      valueController: controller
    });
  }
  var PluginPool = class {
    constructor(apiCache) {
      this.pluginsMap_ = {
        blades: [],
        inputs: [],
        monitors: []
      };
      this.apiCache_ = apiCache;
    }
    getAll() {
      return [
        ...this.pluginsMap_.blades,
        ...this.pluginsMap_.inputs,
        ...this.pluginsMap_.monitors
      ];
    }
    register(bundleId, r4) {
      if (!isCompatible(r4.core)) {
        throw TpError.notCompatible(bundleId, r4.id);
      }
      if (r4.type === "blade") {
        this.pluginsMap_.blades.unshift(r4);
      } else if (r4.type === "input") {
        this.pluginsMap_.inputs.unshift(r4);
      } else if (r4.type === "monitor") {
        this.pluginsMap_.monitors.unshift(r4);
      }
    }
    createInput_(document2, target, params2) {
      return this.pluginsMap_.inputs.reduce((result, plugin) => result !== null && result !== void 0 ? result : createInputBindingController(plugin, {
        document: document2,
        target,
        params: params2
      }), null);
    }
    createMonitor_(document2, target, params2) {
      return this.pluginsMap_.monitors.reduce((result, plugin) => result !== null && result !== void 0 ? result : createMonitorBindingController(plugin, {
        document: document2,
        params: params2,
        target
      }), null);
    }
    createBinding(doc, target, params2) {
      const initialValue = target.read();
      if (isEmpty(initialValue)) {
        throw new TpError({
          context: {
            key: target.key
          },
          type: "nomatchingcontroller"
        });
      }
      const ic = this.createInput_(doc, target, params2);
      if (ic) {
        return ic;
      }
      const mc = this.createMonitor_(doc, target, params2);
      if (mc) {
        return mc;
      }
      throw new TpError({
        context: {
          key: target.key
        },
        type: "nomatchingcontroller"
      });
    }
    createBlade(document2, params2) {
      const bc = this.pluginsMap_.blades.reduce((result, plugin) => result !== null && result !== void 0 ? result : createBladeController(plugin, {
        document: document2,
        params: params2
      }), null);
      if (!bc) {
        throw new TpError({
          type: "nomatchingview",
          context: {
            params: params2
          }
        });
      }
      return bc;
    }
    createInputBindingApi_(bc) {
      const api = this.pluginsMap_.inputs.reduce((result, plugin) => {
        var _a, _b;
        if (result) {
          return result;
        }
        return (_b = (_a = plugin.api) === null || _a === void 0 ? void 0 : _a.call(plugin, {
          controller: bc
        })) !== null && _b !== void 0 ? _b : null;
      }, null);
      return this.apiCache_.add(bc, api !== null && api !== void 0 ? api : new BindingApi(bc));
    }
    createMonitorBindingApi_(bc) {
      const api = this.pluginsMap_.monitors.reduce((result, plugin) => {
        var _a, _b;
        if (result) {
          return result;
        }
        return (_b = (_a = plugin.api) === null || _a === void 0 ? void 0 : _a.call(plugin, {
          controller: bc
        })) !== null && _b !== void 0 ? _b : null;
      }, null);
      return this.apiCache_.add(bc, api !== null && api !== void 0 ? api : new BindingApi(bc));
    }
    createBindingApi(bc) {
      if (this.apiCache_.has(bc)) {
        return this.apiCache_.get(bc);
      }
      if (isInputBindingController(bc)) {
        return this.createInputBindingApi_(bc);
      }
      if (isMonitorBindingController(bc)) {
        return this.createMonitorBindingApi_(bc);
      }
      throw TpError.shouldNeverHappen();
    }
    createApi(bc) {
      if (this.apiCache_.has(bc)) {
        return this.apiCache_.get(bc);
      }
      if (isBindingController(bc)) {
        return this.createBindingApi(bc);
      }
      const api = this.pluginsMap_.blades.reduce((result, plugin) => result !== null && result !== void 0 ? result : plugin.api({
        controller: bc,
        pool: this
      }), null);
      if (!api) {
        throw TpError.shouldNeverHappen();
      }
      return this.apiCache_.add(bc, api);
    }
  };
  var sharedCache = new BladeApiCache();
  function createDefaultPluginPool() {
    const pool = new PluginPool(sharedCache);
    [
      Point2dInputPlugin,
      Point3dInputPlugin,
      Point4dInputPlugin,
      StringInputPlugin,
      NumberInputPlugin,
      StringColorInputPlugin,
      ObjectColorInputPlugin,
      NumberColorInputPlugin,
      BooleanInputPlugin,
      BooleanMonitorPlugin,
      StringMonitorPlugin,
      NumberMonitorPlugin,
      ButtonBladePlugin,
      FolderBladePlugin,
      TabBladePlugin
    ].forEach((p3) => {
      pool.register("core", p3);
    });
    return pool;
  }
  var ListBladeApi = class extends BladeApi {
    /**
     * @hidden
     */
    constructor(controller) {
      super(controller);
      this.emitter_ = new Emitter();
      this.controller.value.emitter.on("change", (ev) => {
        this.emitter_.emit("change", new TpChangeEvent(this, ev.rawValue));
      });
    }
    get label() {
      return this.controller.labelController.props.get("label");
    }
    set label(label) {
      this.controller.labelController.props.set("label", label);
    }
    get options() {
      return this.controller.valueController.props.get("options");
    }
    set options(options) {
      this.controller.valueController.props.set("options", options);
    }
    get value() {
      return this.controller.value.rawValue;
    }
    set value(value) {
      this.controller.value.rawValue = value;
    }
    on(eventName, handler) {
      const bh = handler.bind(this);
      this.emitter_.on(eventName, (ev) => {
        bh(ev);
      }, {
        key: handler
      });
      return this;
    }
    off(eventName, handler) {
      this.emitter_.off(eventName, handler);
      return this;
    }
  };
  var SeparatorBladeApi = class extends BladeApi {
  };
  var SliderBladeApi = class extends BladeApi {
    /**
     * @hidden
     */
    constructor(controller) {
      super(controller);
      this.emitter_ = new Emitter();
      this.controller.value.emitter.on("change", (ev) => {
        this.emitter_.emit("change", new TpChangeEvent(this, ev.rawValue));
      });
    }
    get label() {
      return this.controller.labelController.props.get("label");
    }
    set label(label) {
      this.controller.labelController.props.set("label", label);
    }
    get max() {
      return this.controller.valueController.sliderController.props.get("max");
    }
    set max(max) {
      this.controller.valueController.sliderController.props.set("max", max);
    }
    get min() {
      return this.controller.valueController.sliderController.props.get("min");
    }
    set min(min) {
      this.controller.valueController.sliderController.props.set("min", min);
    }
    get value() {
      return this.controller.value.rawValue;
    }
    set value(value) {
      this.controller.value.rawValue = value;
    }
    on(eventName, handler) {
      const bh = handler.bind(this);
      this.emitter_.on(eventName, (ev) => {
        bh(ev);
      }, {
        key: handler
      });
      return this;
    }
    off(eventName, handler) {
      this.emitter_.off(eventName, handler);
      return this;
    }
  };
  var TextBladeApi = class extends BladeApi {
    /**
     * @hidden
     */
    constructor(controller) {
      super(controller);
      this.emitter_ = new Emitter();
      this.controller.value.emitter.on("change", (ev) => {
        this.emitter_.emit("change", new TpChangeEvent(this, ev.rawValue));
      });
    }
    get label() {
      return this.controller.labelController.props.get("label");
    }
    set label(label) {
      this.controller.labelController.props.set("label", label);
    }
    get formatter() {
      return this.controller.valueController.props.get("formatter");
    }
    set formatter(formatter) {
      this.controller.valueController.props.set("formatter", formatter);
    }
    get value() {
      return this.controller.value.rawValue;
    }
    set value(value) {
      this.controller.value.rawValue = value;
    }
    on(eventName, handler) {
      const bh = handler.bind(this);
      this.emitter_.on(eventName, (ev) => {
        bh(ev);
      }, {
        key: handler
      });
      return this;
    }
    off(eventName, handler) {
      this.emitter_.off(eventName, handler);
      return this;
    }
  };
  var ListBladePlugin = /* @__PURE__ */ (function() {
    return {
      id: "list",
      type: "blade",
      core: VERSION$1,
      accept(params2) {
        const result = parseRecord(params2, (p3) => ({
          options: p3.required.custom(parseListOptions),
          value: p3.required.raw,
          view: p3.required.constant("list"),
          label: p3.optional.string
        }));
        return result ? { params: result } : null;
      },
      controller(args) {
        const lc = new ListConstraint(normalizeListOptions(args.params.options));
        const value = createValue(args.params.value, {
          constraint: lc
        });
        const ic = new ListController(args.document, {
          props: new ValueMap({
            options: lc.values.value("options")
          }),
          value,
          viewProps: args.viewProps
        });
        return new LabeledValueBladeController(args.document, {
          blade: args.blade,
          props: ValueMap.fromObject({
            label: args.params.label
          }),
          value,
          valueController: ic
        });
      },
      api(args) {
        if (!(args.controller instanceof LabeledValueBladeController)) {
          return null;
        }
        if (!(args.controller.valueController instanceof ListController)) {
          return null;
        }
        return new ListBladeApi(args.controller);
      }
    };
  })();
  var RootApi = class extends FolderApi {
    /**
     * @hidden
     */
    constructor(controller, pool) {
      super(controller, pool);
    }
    get element() {
      return this.controller.view.element;
    }
  };
  var RootController = class extends FolderController {
    constructor(doc, config) {
      super(doc, {
        expanded: config.expanded,
        blade: config.blade,
        props: config.props,
        root: true,
        viewProps: config.viewProps
      });
    }
  };
  var cn = ClassName("spr");
  var SeparatorView = class {
    constructor(doc, config) {
      this.element = doc.createElement("div");
      this.element.classList.add(cn());
      config.viewProps.bindClassModifiers(this.element);
      const hrElem = doc.createElement("hr");
      hrElem.classList.add(cn("r"));
      this.element.appendChild(hrElem);
    }
  };
  var SeparatorController = class extends BladeController {
    /**
     * @hidden
     */
    constructor(doc, config) {
      super(Object.assign(Object.assign({}, config), { view: new SeparatorView(doc, {
        viewProps: config.viewProps
      }) }));
    }
  };
  var SeparatorBladePlugin = {
    id: "separator",
    type: "blade",
    core: VERSION$1,
    accept(params2) {
      const result = parseRecord(params2, (p3) => ({
        view: p3.required.constant("separator")
      }));
      return result ? { params: result } : null;
    },
    controller(args) {
      return new SeparatorController(args.document, {
        blade: args.blade,
        viewProps: args.viewProps
      });
    },
    api(args) {
      if (!(args.controller instanceof SeparatorController)) {
        return null;
      }
      return new SeparatorBladeApi(args.controller);
    }
  };
  var SliderBladePlugin = {
    id: "slider",
    type: "blade",
    core: VERSION$1,
    accept(params2) {
      const result = parseRecord(params2, (p3) => ({
        max: p3.required.number,
        min: p3.required.number,
        view: p3.required.constant("slider"),
        format: p3.optional.function,
        label: p3.optional.string,
        value: p3.optional.number
      }));
      return result ? { params: result } : null;
    },
    controller(args) {
      var _a, _b;
      const initialValue = (_a = args.params.value) !== null && _a !== void 0 ? _a : 0;
      const drc = new DefiniteRangeConstraint({
        max: args.params.max,
        min: args.params.min
      });
      const v3 = createValue(initialValue, {
        constraint: drc
      });
      const vc = new SliderTextController(args.document, Object.assign(Object.assign({}, createSliderTextProps({
        formatter: (_b = args.params.format) !== null && _b !== void 0 ? _b : numberToString,
        keyScale: createValue(1),
        max: drc.values.value("max"),
        min: drc.values.value("min"),
        pointerScale: getSuitablePointerScale(args.params, initialValue)
      })), { parser: parseNumber, value: v3, viewProps: args.viewProps }));
      return new LabeledValueBladeController(args.document, {
        blade: args.blade,
        props: ValueMap.fromObject({
          label: args.params.label
        }),
        value: v3,
        valueController: vc
      });
    },
    api(args) {
      if (!(args.controller instanceof LabeledValueBladeController)) {
        return null;
      }
      if (!(args.controller.valueController instanceof SliderTextController)) {
        return null;
      }
      return new SliderBladeApi(args.controller);
    }
  };
  var TextBladePlugin = /* @__PURE__ */ (function() {
    return {
      id: "text",
      type: "blade",
      core: VERSION$1,
      accept(params2) {
        const result = parseRecord(params2, (p3) => ({
          parse: p3.required.function,
          value: p3.required.raw,
          view: p3.required.constant("text"),
          format: p3.optional.function,
          label: p3.optional.string
        }));
        return result ? { params: result } : null;
      },
      controller(args) {
        var _a;
        const v3 = createValue(args.params.value);
        const ic = new TextController(args.document, {
          parser: args.params.parse,
          props: ValueMap.fromObject({
            formatter: (_a = args.params.format) !== null && _a !== void 0 ? _a : ((v4) => String(v4))
          }),
          value: v3,
          viewProps: args.viewProps
        });
        return new LabeledValueBladeController(args.document, {
          blade: args.blade,
          props: ValueMap.fromObject({
            label: args.params.label
          }),
          value: v3,
          valueController: ic
        });
      },
      api(args) {
        if (!(args.controller instanceof LabeledValueBladeController)) {
          return null;
        }
        if (!(args.controller.valueController instanceof TextController)) {
          return null;
        }
        return new TextBladeApi(args.controller);
      }
    };
  })();
  function createDefaultWrapperElement(doc) {
    const elem = doc.createElement("div");
    elem.classList.add(ClassName("dfw")());
    if (doc.body) {
      doc.body.appendChild(elem);
    }
    return elem;
  }
  function embedStyle(doc, id, css) {
    if (doc.querySelector(`style[data-tp-style=${id}]`)) {
      return;
    }
    const styleElem = doc.createElement("style");
    styleElem.dataset.tpStyle = id;
    styleElem.textContent = css;
    doc.head.appendChild(styleElem);
  }
  var Pane = class extends RootApi {
    constructor(opt_config) {
      var _a, _b;
      const config = opt_config !== null && opt_config !== void 0 ? opt_config : {};
      const doc = (_a = config.document) !== null && _a !== void 0 ? _a : getWindowDocument();
      const pool = createDefaultPluginPool();
      const rootController = new RootController(doc, {
        expanded: config.expanded,
        blade: createBlade(),
        props: ValueMap.fromObject({
          title: config.title
        }),
        viewProps: ViewProps.create()
      });
      super(rootController, pool);
      this.pool_ = pool;
      this.containerElem_ = (_b = config.container) !== null && _b !== void 0 ? _b : createDefaultWrapperElement(doc);
      this.containerElem_.appendChild(this.element);
      this.doc_ = doc;
      this.usesDefaultWrapper_ = !config.container;
      this.setUpDefaultPlugins_();
    }
    get document() {
      if (!this.doc_) {
        throw TpError.alreadyDisposed();
      }
      return this.doc_;
    }
    dispose() {
      const containerElem = this.containerElem_;
      if (!containerElem) {
        throw TpError.alreadyDisposed();
      }
      if (this.usesDefaultWrapper_) {
        const parentElem = containerElem.parentElement;
        if (parentElem) {
          parentElem.removeChild(containerElem);
        }
      }
      this.containerElem_ = null;
      this.doc_ = null;
      super.dispose();
    }
    registerPlugin(bundle) {
      if (bundle.css) {
        embedStyle(this.document, `plugin-${bundle.id}`, bundle.css);
      }
      const plugins = "plugin" in bundle ? [bundle.plugin] : "plugins" in bundle ? bundle.plugins : [];
      plugins.forEach((p3) => {
        this.pool_.register(bundle.id, p3);
      });
    }
    setUpDefaultPlugins_() {
      this.registerPlugin({
        id: "default",
        // NOTE: This string literal will be replaced with the default CSS by Rollup at the compilation time
        css: '.tp-tbiv_b,.tp-coltxtv_ms,.tp-colswv_b,.tp-ckbv_i,.tp-sglv_i,.tp-mllv_i,.tp-grlv_g,.tp-txtv_i,.tp-p2dpv_p,.tp-colswv_sw,.tp-rotv_b,.tp-fldv_b,.tp-p2dv_b,.tp-btnv_b,.tp-lstv_s{-webkit-appearance:none;-moz-appearance:none;appearance:none;background-color:rgba(0,0,0,0);border-width:0;font-family:inherit;font-size:inherit;font-weight:inherit;margin:0;outline:none;padding:0}.tp-p2dv_b,.tp-btnv_b,.tp-lstv_s{background-color:var(--btn-bg);border-radius:var(--bld-br);color:var(--btn-fg);cursor:pointer;display:block;font-weight:bold;height:var(--cnt-usz);line-height:var(--cnt-usz);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.tp-p2dv_b:hover,.tp-btnv_b:hover,.tp-lstv_s:hover{background-color:var(--btn-bg-h)}.tp-p2dv_b:focus,.tp-btnv_b:focus,.tp-lstv_s:focus{background-color:var(--btn-bg-f)}.tp-p2dv_b:active,.tp-btnv_b:active,.tp-lstv_s:active{background-color:var(--btn-bg-a)}.tp-p2dv_b:disabled,.tp-btnv_b:disabled,.tp-lstv_s:disabled{opacity:.5}.tp-rotv_c>.tp-cntv.tp-v-lst,.tp-tbpv_c>.tp-cntv.tp-v-lst,.tp-fldv_c>.tp-cntv.tp-v-lst{margin-bottom:calc(-1*var(--cnt-vp))}.tp-rotv_c>.tp-fldv.tp-v-lst .tp-fldv_c,.tp-tbpv_c>.tp-fldv.tp-v-lst .tp-fldv_c,.tp-fldv_c>.tp-fldv.tp-v-lst .tp-fldv_c{border-bottom-left-radius:0}.tp-rotv_c>.tp-fldv.tp-v-lst .tp-fldv_b,.tp-tbpv_c>.tp-fldv.tp-v-lst .tp-fldv_b,.tp-fldv_c>.tp-fldv.tp-v-lst .tp-fldv_b{border-bottom-left-radius:0}.tp-rotv_c>*:not(.tp-v-fst),.tp-tbpv_c>*:not(.tp-v-fst),.tp-fldv_c>*:not(.tp-v-fst){margin-top:var(--cnt-usp)}.tp-rotv_c>.tp-sprv:not(.tp-v-fst),.tp-tbpv_c>.tp-sprv:not(.tp-v-fst),.tp-fldv_c>.tp-sprv:not(.tp-v-fst),.tp-rotv_c>.tp-cntv:not(.tp-v-fst),.tp-tbpv_c>.tp-cntv:not(.tp-v-fst),.tp-fldv_c>.tp-cntv:not(.tp-v-fst){margin-top:var(--cnt-vp)}.tp-rotv_c>.tp-sprv+*:not(.tp-v-hidden),.tp-tbpv_c>.tp-sprv+*:not(.tp-v-hidden),.tp-fldv_c>.tp-sprv+*:not(.tp-v-hidden),.tp-rotv_c>.tp-cntv+*:not(.tp-v-hidden),.tp-tbpv_c>.tp-cntv+*:not(.tp-v-hidden),.tp-fldv_c>.tp-cntv+*:not(.tp-v-hidden){margin-top:var(--cnt-vp)}.tp-rotv_c>.tp-sprv:not(.tp-v-hidden)+.tp-sprv,.tp-tbpv_c>.tp-sprv:not(.tp-v-hidden)+.tp-sprv,.tp-fldv_c>.tp-sprv:not(.tp-v-hidden)+.tp-sprv,.tp-rotv_c>.tp-cntv:not(.tp-v-hidden)+.tp-cntv,.tp-tbpv_c>.tp-cntv:not(.tp-v-hidden)+.tp-cntv,.tp-fldv_c>.tp-cntv:not(.tp-v-hidden)+.tp-cntv{margin-top:0}.tp-tbpv_c>.tp-cntv,.tp-fldv_c>.tp-cntv{margin-left:4px}.tp-tbpv_c>.tp-fldv>.tp-fldv_b,.tp-fldv_c>.tp-fldv>.tp-fldv_b{border-top-left-radius:var(--bld-br);border-bottom-left-radius:var(--bld-br)}.tp-tbpv_c>.tp-fldv.tp-fldv-expanded>.tp-fldv_b,.tp-fldv_c>.tp-fldv.tp-fldv-expanded>.tp-fldv_b{border-bottom-left-radius:0}.tp-tbpv_c .tp-fldv>.tp-fldv_c,.tp-fldv_c .tp-fldv>.tp-fldv_c{border-bottom-left-radius:var(--bld-br)}.tp-tbpv_c>.tp-cntv+.tp-fldv>.tp-fldv_b,.tp-fldv_c>.tp-cntv+.tp-fldv>.tp-fldv_b{border-top-left-radius:0}.tp-tbpv_c>.tp-cntv+.tp-tabv>.tp-tabv_t,.tp-fldv_c>.tp-cntv+.tp-tabv>.tp-tabv_t{border-top-left-radius:0}.tp-tbpv_c>.tp-tabv>.tp-tabv_t,.tp-fldv_c>.tp-tabv>.tp-tabv_t{border-top-left-radius:var(--bld-br)}.tp-tbpv_c .tp-tabv>.tp-tabv_c,.tp-fldv_c .tp-tabv>.tp-tabv_c{border-bottom-left-radius:var(--bld-br)}.tp-rotv_b,.tp-fldv_b{background-color:var(--cnt-bg);color:var(--cnt-fg);cursor:pointer;display:block;height:calc(var(--cnt-usz) + 4px);line-height:calc(var(--cnt-usz) + 4px);overflow:hidden;padding-left:var(--cnt-hp);padding-right:calc(4px + var(--cnt-usz) + var(--cnt-hp));position:relative;text-align:left;text-overflow:ellipsis;white-space:nowrap;width:100%;transition:border-radius .2s ease-in-out .2s}.tp-rotv_b:hover,.tp-fldv_b:hover{background-color:var(--cnt-bg-h)}.tp-rotv_b:focus,.tp-fldv_b:focus{background-color:var(--cnt-bg-f)}.tp-rotv_b:active,.tp-fldv_b:active{background-color:var(--cnt-bg-a)}.tp-rotv_b:disabled,.tp-fldv_b:disabled{opacity:.5}.tp-rotv_m,.tp-fldv_m{background:linear-gradient(to left, var(--cnt-fg), var(--cnt-fg) 2px, transparent 2px, transparent 4px, var(--cnt-fg) 4px);border-radius:2px;bottom:0;content:"";display:block;height:6px;right:calc(var(--cnt-hp) + (var(--cnt-usz) + 4px - 6px)/2 - 2px);margin:auto;opacity:.5;position:absolute;top:0;transform:rotate(90deg);transition:transform .2s ease-in-out;width:6px}.tp-rotv.tp-rotv-expanded .tp-rotv_m,.tp-fldv.tp-fldv-expanded>.tp-fldv_b>.tp-fldv_m{transform:none}.tp-rotv_c,.tp-fldv_c{box-sizing:border-box;height:0;opacity:0;overflow:hidden;padding-bottom:0;padding-top:0;position:relative;transition:height .2s ease-in-out,opacity .2s linear,padding .2s ease-in-out}.tp-rotv.tp-rotv-cpl:not(.tp-rotv-expanded) .tp-rotv_c,.tp-fldv.tp-fldv-cpl:not(.tp-fldv-expanded)>.tp-fldv_c{display:none}.tp-rotv.tp-rotv-expanded .tp-rotv_c,.tp-fldv.tp-fldv-expanded>.tp-fldv_c{opacity:1;padding-bottom:var(--cnt-vp);padding-top:var(--cnt-vp);transform:none;overflow:visible;transition:height .2s ease-in-out,opacity .2s linear .2s,padding .2s ease-in-out}.tp-txtv_i,.tp-p2dpv_p,.tp-colswv_sw{background-color:var(--in-bg);border-radius:var(--bld-br);box-sizing:border-box;color:var(--in-fg);font-family:inherit;height:var(--cnt-usz);line-height:var(--cnt-usz);min-width:0;width:100%}.tp-txtv_i:hover,.tp-p2dpv_p:hover,.tp-colswv_sw:hover{background-color:var(--in-bg-h)}.tp-txtv_i:focus,.tp-p2dpv_p:focus,.tp-colswv_sw:focus{background-color:var(--in-bg-f)}.tp-txtv_i:active,.tp-p2dpv_p:active,.tp-colswv_sw:active{background-color:var(--in-bg-a)}.tp-txtv_i:disabled,.tp-p2dpv_p:disabled,.tp-colswv_sw:disabled{opacity:.5}.tp-lstv,.tp-coltxtv_m{position:relative}.tp-lstv_s{padding:0 20px 0 4px;width:100%}.tp-lstv_m,.tp-coltxtv_mm{bottom:0;margin:auto;pointer-events:none;position:absolute;right:2px;top:0}.tp-lstv_m svg,.tp-coltxtv_mm svg{bottom:0;height:16px;margin:auto;position:absolute;right:0;top:0;width:16px}.tp-lstv_m svg path,.tp-coltxtv_mm svg path{fill:currentColor}.tp-sglv_i,.tp-mllv_i,.tp-grlv_g{background-color:var(--mo-bg);border-radius:var(--bld-br);box-sizing:border-box;color:var(--mo-fg);height:var(--cnt-usz);scrollbar-color:currentColor rgba(0,0,0,0);scrollbar-width:thin;width:100%}.tp-sglv_i::-webkit-scrollbar,.tp-mllv_i::-webkit-scrollbar,.tp-grlv_g::-webkit-scrollbar{height:8px;width:8px}.tp-sglv_i::-webkit-scrollbar-corner,.tp-mllv_i::-webkit-scrollbar-corner,.tp-grlv_g::-webkit-scrollbar-corner{background-color:rgba(0,0,0,0)}.tp-sglv_i::-webkit-scrollbar-thumb,.tp-mllv_i::-webkit-scrollbar-thumb,.tp-grlv_g::-webkit-scrollbar-thumb{background-clip:padding-box;background-color:currentColor;border:rgba(0,0,0,0) solid 2px;border-radius:4px}.tp-pndtxtv,.tp-coltxtv_w{display:flex}.tp-pndtxtv_a,.tp-coltxtv_c{width:100%}.tp-pndtxtv_a+.tp-pndtxtv_a,.tp-coltxtv_c+.tp-pndtxtv_a,.tp-pndtxtv_a+.tp-coltxtv_c,.tp-coltxtv_c+.tp-coltxtv_c{margin-left:2px}.tp-rotv{--bs-bg: var(--tp-base-background-color, hsl(230, 7%, 17%));--bs-br: var(--tp-base-border-radius, 6px);--bs-ff: var(--tp-base-font-family, Roboto Mono, Source Code Pro, Menlo, Courier, monospace);--bs-sh: var(--tp-base-shadow-color, rgba(0, 0, 0, 0.2));--bld-br: var(--tp-blade-border-radius, 2px);--bld-hp: var(--tp-blade-horizontal-padding, 4px);--bld-vw: var(--tp-blade-value-width, 160px);--btn-bg: var(--tp-button-background-color, hsl(230, 7%, 70%));--btn-bg-a: var(--tp-button-background-color-active, #d6d7db);--btn-bg-f: var(--tp-button-background-color-focus, #c8cad0);--btn-bg-h: var(--tp-button-background-color-hover, #bbbcc4);--btn-fg: var(--tp-button-foreground-color, hsl(230, 7%, 17%));--cnt-bg: var(--tp-container-background-color, rgba(187, 188, 196, 0.1));--cnt-bg-a: var(--tp-container-background-color-active, rgba(187, 188, 196, 0.25));--cnt-bg-f: var(--tp-container-background-color-focus, rgba(187, 188, 196, 0.2));--cnt-bg-h: var(--tp-container-background-color-hover, rgba(187, 188, 196, 0.15));--cnt-fg: var(--tp-container-foreground-color, hsl(230, 7%, 75%));--cnt-hp: var(--tp-container-horizontal-padding, 4px);--cnt-vp: var(--tp-container-vertical-padding, 4px);--cnt-usp: var(--tp-container-unit-spacing, 4px);--cnt-usz: var(--tp-container-unit-size, 20px);--in-bg: var(--tp-input-background-color, rgba(187, 188, 196, 0.1));--in-bg-a: var(--tp-input-background-color-active, rgba(187, 188, 196, 0.25));--in-bg-f: var(--tp-input-background-color-focus, rgba(187, 188, 196, 0.2));--in-bg-h: var(--tp-input-background-color-hover, rgba(187, 188, 196, 0.15));--in-fg: var(--tp-input-foreground-color, hsl(230, 7%, 75%));--lbl-fg: var(--tp-label-foreground-color, rgba(187, 188, 196, 0.7));--mo-bg: var(--tp-monitor-background-color, rgba(0, 0, 0, 0.2));--mo-fg: var(--tp-monitor-foreground-color, rgba(187, 188, 196, 0.7));--grv-fg: var(--tp-groove-foreground-color, rgba(187, 188, 196, 0.1))}.tp-btnv_b{width:100%}.tp-btnv_t{text-align:center}.tp-ckbv_l{display:block;position:relative}.tp-ckbv_i{left:0;opacity:0;position:absolute;top:0}.tp-ckbv_w{background-color:var(--in-bg);border-radius:var(--bld-br);cursor:pointer;display:block;height:var(--cnt-usz);position:relative;width:var(--cnt-usz)}.tp-ckbv_w svg{display:block;height:16px;inset:0;margin:auto;opacity:0;position:absolute;width:16px}.tp-ckbv_w svg path{fill:none;stroke:var(--in-fg);stroke-width:2}.tp-ckbv_i:hover+.tp-ckbv_w{background-color:var(--in-bg-h)}.tp-ckbv_i:focus+.tp-ckbv_w{background-color:var(--in-bg-f)}.tp-ckbv_i:active+.tp-ckbv_w{background-color:var(--in-bg-a)}.tp-ckbv_i:checked+.tp-ckbv_w svg{opacity:1}.tp-ckbv.tp-v-disabled .tp-ckbv_w{opacity:.5}.tp-colv{position:relative}.tp-colv_h{display:flex}.tp-colv_s{flex-grow:0;flex-shrink:0;width:var(--cnt-usz)}.tp-colv_t{flex:1;margin-left:4px}.tp-colv_p{height:0;margin-top:0;opacity:0;overflow:hidden;transition:height .2s ease-in-out,opacity .2s linear,margin .2s ease-in-out}.tp-colv.tp-colv-expanded.tp-colv-cpl .tp-colv_p{overflow:visible}.tp-colv.tp-colv-expanded .tp-colv_p{margin-top:var(--cnt-usp);opacity:1}.tp-colv .tp-popv{left:calc(-1*var(--cnt-hp));right:calc(-1*var(--cnt-hp));top:var(--cnt-usz)}.tp-colpv_h,.tp-colpv_ap{margin-left:6px;margin-right:6px}.tp-colpv_h{margin-top:var(--cnt-usp)}.tp-colpv_rgb{display:flex;margin-top:var(--cnt-usp);width:100%}.tp-colpv_a{display:flex;margin-top:var(--cnt-vp);padding-top:calc(var(--cnt-vp) + 2px);position:relative}.tp-colpv_a::before{background-color:var(--grv-fg);content:"";height:2px;left:calc(-1*var(--cnt-hp));position:absolute;right:calc(-1*var(--cnt-hp));top:0}.tp-colpv.tp-v-disabled .tp-colpv_a::before{opacity:.5}.tp-colpv_ap{align-items:center;display:flex;flex:3}.tp-colpv_at{flex:1;margin-left:4px}.tp-svpv{border-radius:var(--bld-br);outline:none;overflow:hidden;position:relative}.tp-svpv.tp-v-disabled{opacity:.5}.tp-svpv_c{cursor:crosshair;display:block;height:calc(var(--cnt-usz)*4);width:100%}.tp-svpv_m{border-radius:100%;border:rgba(255,255,255,.75) solid 2px;box-sizing:border-box;filter:drop-shadow(0 0 1px rgba(0, 0, 0, 0.3));height:12px;margin-left:-6px;margin-top:-6px;pointer-events:none;position:absolute;width:12px}.tp-svpv:focus .tp-svpv_m{border-color:#fff}.tp-hplv{cursor:pointer;height:var(--cnt-usz);outline:none;position:relative}.tp-hplv.tp-v-disabled{opacity:.5}.tp-hplv_c{background-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAAABCAYAAABubagXAAAAQ0lEQVQoU2P8z8Dwn0GCgQEDi2OK/RBgYHjBgIpfovFh8j8YBIgzFGQxuqEgPhaDOT5gOhPkdCxOZeBg+IDFZZiGAgCaSSMYtcRHLgAAAABJRU5ErkJggg==);background-position:left top;background-repeat:no-repeat;background-size:100% 100%;border-radius:2px;display:block;height:4px;left:0;margin-top:-2px;position:absolute;top:50%;width:100%}.tp-hplv_m{border-radius:var(--bld-br);border:rgba(255,255,255,.75) solid 2px;box-shadow:0 0 2px rgba(0,0,0,.1);box-sizing:border-box;height:12px;left:50%;margin-left:-6px;margin-top:-6px;position:absolute;top:50%;width:12px}.tp-hplv:focus .tp-hplv_m{border-color:#fff}.tp-aplv{cursor:pointer;height:var(--cnt-usz);outline:none;position:relative;width:100%}.tp-aplv.tp-v-disabled{opacity:.5}.tp-aplv_b{background-color:#fff;background-image:linear-gradient(to top right, #ddd 25%, transparent 25%, transparent 75%, #ddd 75%),linear-gradient(to top right, #ddd 25%, transparent 25%, transparent 75%, #ddd 75%);background-size:4px 4px;background-position:0 0,2px 2px;border-radius:2px;display:block;height:4px;left:0;margin-top:-2px;overflow:hidden;position:absolute;top:50%;width:100%}.tp-aplv_c{inset:0;position:absolute}.tp-aplv_m{background-color:#fff;background-image:linear-gradient(to top right, #ddd 25%, transparent 25%, transparent 75%, #ddd 75%),linear-gradient(to top right, #ddd 25%, transparent 25%, transparent 75%, #ddd 75%);background-size:12px 12px;background-position:0 0,6px 6px;border-radius:var(--bld-br);box-shadow:0 0 2px rgba(0,0,0,.1);height:12px;left:50%;margin-left:-6px;margin-top:-6px;overflow:hidden;position:absolute;top:50%;width:12px}.tp-aplv_p{border-radius:var(--bld-br);border:rgba(255,255,255,.75) solid 2px;box-sizing:border-box;inset:0;position:absolute}.tp-aplv:focus .tp-aplv_p{border-color:#fff}.tp-colswv{background-color:#fff;background-image:linear-gradient(to top right, #ddd 25%, transparent 25%, transparent 75%, #ddd 75%),linear-gradient(to top right, #ddd 25%, transparent 25%, transparent 75%, #ddd 75%);background-size:10px 10px;background-position:0 0,5px 5px;border-radius:var(--bld-br);overflow:hidden}.tp-colswv.tp-v-disabled{opacity:.5}.tp-colswv_sw{border-radius:0}.tp-colswv_b{cursor:pointer;display:block;height:var(--cnt-usz);left:0;position:absolute;top:0;width:var(--cnt-usz)}.tp-colswv_b:focus::after{border:rgba(255,255,255,.75) solid 2px;border-radius:var(--bld-br);content:"";display:block;inset:0;position:absolute}.tp-coltxtv{display:flex;width:100%}.tp-coltxtv_m{margin-right:4px}.tp-coltxtv_ms{border-radius:var(--bld-br);color:var(--lbl-fg);cursor:pointer;height:var(--cnt-usz);line-height:var(--cnt-usz);padding:0 18px 0 4px}.tp-coltxtv_ms:hover{background-color:var(--in-bg-h)}.tp-coltxtv_ms:focus{background-color:var(--in-bg-f)}.tp-coltxtv_ms:active{background-color:var(--in-bg-a)}.tp-coltxtv_mm{color:var(--lbl-fg)}.tp-coltxtv.tp-v-disabled .tp-coltxtv_mm{opacity:.5}.tp-coltxtv_w{flex:1}.tp-dfwv{position:absolute;top:8px;right:8px;width:256px}.tp-fldv{position:relative}.tp-fldv_t{padding-left:4px}.tp-fldv_b:disabled .tp-fldv_m{display:none}.tp-fldv_c{padding-left:4px}.tp-fldv_i{bottom:0;color:var(--cnt-bg);left:0;overflow:hidden;position:absolute;top:calc(var(--cnt-usz) + 4px);width:max(var(--bs-br),4px)}.tp-fldv_i::before{background-color:currentColor;bottom:0;content:"";left:0;position:absolute;top:0;width:4px}.tp-fldv_b:hover+.tp-fldv_i{color:var(--cnt-bg-h)}.tp-fldv_b:focus+.tp-fldv_i{color:var(--cnt-bg-f)}.tp-fldv_b:active+.tp-fldv_i{color:var(--cnt-bg-a)}.tp-fldv.tp-v-disabled>.tp-fldv_i{opacity:.5}.tp-grlv{position:relative}.tp-grlv_g{display:block;height:calc(var(--cnt-usz)*3)}.tp-grlv_g polyline{fill:none;stroke:var(--mo-fg);stroke-linejoin:round}.tp-grlv_t{margin-top:-4px;transition:left .05s,top .05s;visibility:hidden}.tp-grlv_t.tp-grlv_t-a{visibility:visible}.tp-grlv_t.tp-grlv_t-in{transition:none}.tp-grlv.tp-v-disabled .tp-grlv_g{opacity:.5}.tp-grlv .tp-ttv{background-color:var(--mo-fg)}.tp-grlv .tp-ttv::before{border-top-color:var(--mo-fg)}.tp-lblv{align-items:center;display:flex;line-height:1.3;padding-left:var(--cnt-hp);padding-right:var(--cnt-hp)}.tp-lblv.tp-lblv-nol{display:block}.tp-lblv_l{color:var(--lbl-fg);flex:1;-webkit-hyphens:auto;hyphens:auto;overflow:hidden;padding-left:4px;padding-right:16px}.tp-lblv.tp-v-disabled .tp-lblv_l{opacity:.5}.tp-lblv.tp-lblv-nol .tp-lblv_l{display:none}.tp-lblv_v{align-self:flex-start;flex-grow:0;flex-shrink:0;width:var(--bld-vw)}.tp-lblv.tp-lblv-nol .tp-lblv_v{width:100%}.tp-lstv_s{padding:0 20px 0 var(--bld-hp);width:100%}.tp-lstv_m{color:var(--btn-fg)}.tp-sglv_i{padding-left:var(--bld-hp);padding-right:var(--bld-hp)}.tp-sglv.tp-v-disabled .tp-sglv_i{opacity:.5}.tp-mllv_i{display:block;height:calc(var(--cnt-usz)*3);line-height:var(--cnt-usz);padding-left:var(--bld-hp);padding-right:var(--bld-hp);resize:none;white-space:pre}.tp-mllv.tp-v-disabled .tp-mllv_i{opacity:.5}.tp-p2dv{position:relative}.tp-p2dv_h{display:flex}.tp-p2dv_b{height:var(--cnt-usz);margin-right:4px;position:relative;width:var(--cnt-usz)}.tp-p2dv_b svg{display:block;height:16px;left:50%;margin-left:-8px;margin-top:-8px;position:absolute;top:50%;width:16px}.tp-p2dv_b svg path{stroke:currentColor;stroke-width:2}.tp-p2dv_b svg circle{fill:currentColor}.tp-p2dv_t{flex:1}.tp-p2dv_p{height:0;margin-top:0;opacity:0;overflow:hidden;transition:height .2s ease-in-out,opacity .2s linear,margin .2s ease-in-out}.tp-p2dv.tp-p2dv-expanded .tp-p2dv_p{margin-top:var(--cnt-usp);opacity:1}.tp-p2dv .tp-popv{left:calc(-1*var(--cnt-hp));right:calc(-1*var(--cnt-hp));top:var(--cnt-usz)}.tp-p2dpv{padding-left:calc(var(--cnt-usz) + 4px)}.tp-p2dpv_p{cursor:crosshair;height:0;overflow:hidden;padding-bottom:100%;position:relative}.tp-p2dpv.tp-v-disabled .tp-p2dpv_p{opacity:.5}.tp-p2dpv_g{display:block;height:100%;left:0;pointer-events:none;position:absolute;top:0;width:100%}.tp-p2dpv_ax{opacity:.1;stroke:var(--in-fg);stroke-dasharray:1}.tp-p2dpv_l{opacity:.5;stroke:var(--in-fg);stroke-dasharray:1}.tp-p2dpv_m{border:var(--in-fg) solid 1px;border-radius:50%;box-sizing:border-box;height:4px;margin-left:-2px;margin-top:-2px;position:absolute;width:4px}.tp-p2dpv_p:focus .tp-p2dpv_m{background-color:var(--in-fg);border-width:0}.tp-popv{background-color:var(--bs-bg);border-radius:var(--bs-br);box-shadow:0 2px 4px var(--bs-sh);display:none;max-width:var(--bld-vw);padding:var(--cnt-vp) var(--cnt-hp);position:absolute;visibility:hidden;z-index:1000}.tp-popv.tp-popv-v{display:block;visibility:visible}.tp-sldv.tp-v-disabled{opacity:.5}.tp-sldv_t{box-sizing:border-box;cursor:pointer;height:var(--cnt-usz);margin:0 6px;outline:none;position:relative}.tp-sldv_t::before{background-color:var(--in-bg);border-radius:1px;content:"";display:block;height:2px;inset:0;margin:auto;position:absolute}.tp-sldv_k{height:100%;left:0;position:absolute;top:0}.tp-sldv_k::before{background-color:var(--in-fg);border-radius:1px;content:"";display:block;height:2px;inset:0;margin-bottom:auto;margin-top:auto;position:absolute}.tp-sldv_k::after{background-color:var(--btn-bg);border-radius:var(--bld-br);bottom:0;content:"";display:block;height:12px;margin-bottom:auto;margin-top:auto;position:absolute;right:-6px;top:0;width:12px}.tp-sldv_t:hover .tp-sldv_k::after{background-color:var(--btn-bg-h)}.tp-sldv_t:focus .tp-sldv_k::after{background-color:var(--btn-bg-f)}.tp-sldv_t:active .tp-sldv_k::after{background-color:var(--btn-bg-a)}.tp-sldtxtv{display:flex}.tp-sldtxtv_s{flex:2}.tp-sldtxtv_t{flex:1;margin-left:4px}.tp-tabv{position:relative}.tp-tabv_t{align-items:flex-end;color:var(--cnt-bg);display:flex;overflow:hidden;position:relative}.tp-tabv_t:hover{color:var(--cnt-bg-h)}.tp-tabv_t:has(*:focus){color:var(--cnt-bg-f)}.tp-tabv_t:has(*:active){color:var(--cnt-bg-a)}.tp-tabv_t::before{background-color:currentColor;bottom:0;content:"";height:2px;left:0;pointer-events:none;position:absolute;right:0}.tp-tabv.tp-v-disabled .tp-tabv_t::before{opacity:.5}.tp-tabv.tp-tabv-nop .tp-tabv_t{height:calc(var(--cnt-usz) + 4px);position:relative}.tp-tabv.tp-tabv-nop .tp-tabv_t::before{background-color:var(--cnt-bg);bottom:0;content:"";height:2px;left:0;position:absolute;right:0}.tp-tabv_i{bottom:0;color:var(--cnt-bg);left:0;overflow:hidden;position:absolute;top:calc(var(--cnt-usz) + 4px);width:max(var(--bs-br),4px)}.tp-tabv_i::before{background-color:currentColor;bottom:0;content:"";left:0;position:absolute;top:0;width:4px}.tp-tabv_t:hover+.tp-tabv_i{color:var(--cnt-bg-h)}.tp-tabv_t:has(*:focus)+.tp-tabv_i{color:var(--cnt-bg-f)}.tp-tabv_t:has(*:active)+.tp-tabv_i{color:var(--cnt-bg-a)}.tp-tabv.tp-v-disabled>.tp-tabv_i{opacity:.5}.tp-tbiv{flex:1;min-width:0;position:relative}.tp-tbiv+.tp-tbiv{margin-left:2px}.tp-tbiv+.tp-tbiv.tp-v-disabled::before{opacity:.5}.tp-tbiv_b{display:block;padding-left:calc(var(--cnt-hp) + 4px);padding-right:calc(var(--cnt-hp) + 4px);position:relative;width:100%}.tp-tbiv_b:disabled{opacity:.5}.tp-tbiv_b::before{background-color:var(--cnt-bg);content:"";inset:0 0 2px;pointer-events:none;position:absolute}.tp-tbiv_b:hover::before{background-color:var(--cnt-bg-h)}.tp-tbiv_b:focus::before{background-color:var(--cnt-bg-f)}.tp-tbiv_b:active::before{background-color:var(--cnt-bg-a)}.tp-tbiv_t{color:var(--cnt-fg);height:calc(var(--cnt-usz) + 4px);line-height:calc(var(--cnt-usz) + 4px);opacity:.5;overflow:hidden;position:relative;text-overflow:ellipsis}.tp-tbiv.tp-tbiv-sel .tp-tbiv_t{opacity:1}.tp-tbpv_c{padding-bottom:var(--cnt-vp);padding-left:4px;padding-top:var(--cnt-vp)}.tp-txtv{position:relative}.tp-txtv_i{padding-left:var(--bld-hp);padding-right:var(--bld-hp)}.tp-txtv.tp-txtv-fst .tp-txtv_i{border-bottom-right-radius:0;border-top-right-radius:0}.tp-txtv.tp-txtv-mid .tp-txtv_i{border-radius:0}.tp-txtv.tp-txtv-lst .tp-txtv_i{border-bottom-left-radius:0;border-top-left-radius:0}.tp-txtv.tp-txtv-num .tp-txtv_i{text-align:right}.tp-txtv.tp-txtv-drg .tp-txtv_i{opacity:.3}.tp-txtv_k{cursor:pointer;height:100%;left:calc(var(--bld-hp) - 5px);position:absolute;top:0;width:12px}.tp-txtv_k::before{background-color:var(--in-fg);border-radius:1px;bottom:0;content:"";height:calc(var(--cnt-usz) - 4px);left:50%;margin-bottom:auto;margin-left:-1px;margin-top:auto;opacity:.1;position:absolute;top:0;transition:border-radius .1s,height .1s,transform .1s,width .1s;width:2px}.tp-txtv_k:hover::before,.tp-txtv.tp-txtv-drg .tp-txtv_k::before{opacity:1}.tp-txtv.tp-txtv-drg .tp-txtv_k::before{border-radius:50%;height:4px;transform:translateX(-1px);width:4px}.tp-txtv_g{bottom:0;display:block;height:8px;left:50%;margin:auto;overflow:visible;pointer-events:none;position:absolute;top:0;visibility:hidden;width:100%}.tp-txtv.tp-txtv-drg .tp-txtv_g{visibility:visible}.tp-txtv_gb{fill:none;stroke:var(--in-fg);stroke-dasharray:1}.tp-txtv_gh{fill:none;stroke:var(--in-fg)}.tp-txtv .tp-ttv{margin-left:6px;visibility:hidden}.tp-txtv.tp-txtv-drg .tp-ttv{visibility:visible}.tp-ttv{background-color:var(--in-fg);border-radius:var(--bld-br);color:var(--bs-bg);padding:2px 4px;pointer-events:none;position:absolute;transform:translate(-50%, -100%)}.tp-ttv::before{border-color:var(--in-fg) rgba(0,0,0,0) rgba(0,0,0,0) rgba(0,0,0,0);border-style:solid;border-width:2px;box-sizing:border-box;content:"";font-size:.9em;height:4px;left:50%;margin-left:-2px;position:absolute;top:100%;width:4px}.tp-rotv{background-color:var(--bs-bg);border-radius:var(--bs-br);box-shadow:0 2px 4px var(--bs-sh);font-family:var(--bs-ff);font-size:11px;font-weight:500;line-height:1;text-align:left}.tp-rotv_b{border-bottom-left-radius:var(--bs-br);border-bottom-right-radius:var(--bs-br);border-top-left-radius:var(--bs-br);border-top-right-radius:var(--bs-br);padding-left:calc(4px + var(--cnt-usz) + var(--cnt-hp));text-align:center}.tp-rotv.tp-rotv-expanded .tp-rotv_b{border-bottom-left-radius:0;border-bottom-right-radius:0;transition-delay:0s;transition-duration:0s}.tp-rotv.tp-rotv-not>.tp-rotv_b{display:none}.tp-rotv_b:disabled .tp-rotv_m{display:none}.tp-rotv_c>.tp-fldv.tp-v-lst>.tp-fldv_c{border-bottom-left-radius:var(--bs-br);border-bottom-right-radius:var(--bs-br)}.tp-rotv_c>.tp-fldv.tp-v-lst>.tp-fldv_i{border-bottom-left-radius:var(--bs-br)}.tp-rotv_c>.tp-fldv.tp-v-lst:not(.tp-fldv-expanded)>.tp-fldv_b{border-bottom-left-radius:var(--bs-br);border-bottom-right-radius:var(--bs-br)}.tp-rotv_c>.tp-fldv.tp-v-lst.tp-fldv-expanded>.tp-fldv_b{transition-delay:0s;transition-duration:0s}.tp-rotv_c .tp-fldv.tp-v-vlst:not(.tp-fldv-expanded)>.tp-fldv_b{border-bottom-right-radius:var(--bs-br)}.tp-rotv.tp-rotv-not .tp-rotv_c>.tp-fldv.tp-v-fst{margin-top:calc(-1*var(--cnt-vp))}.tp-rotv.tp-rotv-not .tp-rotv_c>.tp-fldv.tp-v-fst>.tp-fldv_b{border-top-left-radius:var(--bs-br);border-top-right-radius:var(--bs-br)}.tp-rotv_c>.tp-tabv.tp-v-lst>.tp-tabv_c{border-bottom-left-radius:var(--bs-br);border-bottom-right-radius:var(--bs-br)}.tp-rotv_c>.tp-tabv.tp-v-lst>.tp-tabv_i{border-bottom-left-radius:var(--bs-br)}.tp-rotv.tp-rotv-not .tp-rotv_c>.tp-tabv.tp-v-fst{margin-top:calc(-1*var(--cnt-vp))}.tp-rotv.tp-rotv-not .tp-rotv_c>.tp-tabv.tp-v-fst>.tp-tabv_t{border-top-left-radius:var(--bs-br);border-top-right-radius:var(--bs-br)}.tp-rotv.tp-v-disabled,.tp-rotv .tp-v-disabled{pointer-events:none}.tp-rotv.tp-v-hidden,.tp-rotv .tp-v-hidden{display:none}.tp-sprv_r{background-color:var(--grv-fg);border-width:0;display:block;height:2px;margin:0;width:100%}.tp-sprv.tp-v-disabled .tp-sprv_r{opacity:.5}',
        plugins: [
          ListBladePlugin,
          SeparatorBladePlugin,
          SliderBladePlugin,
          TabBladePlugin,
          TextBladePlugin
        ]
      });
    }
  };
  var VERSION = new Semver("4.0.5");

  // src/controls.js
  function createControls(params2, schemeNames, cb) {
    const pane2 = new Pane({ title: "prism currents", expanded: false });
    if (cb.presetNames.length) {
      pane2.addBinding(params2, "preset", {
        options: Object.fromEntries([["\u2014", ""], ...cb.presetNames.map((n2) => [n2, n2])])
      }).on("change", (ev) => ev.value && cb.onPreset(ev.value));
    }
    pane2.addButton({ title: "save image" }).on("click", () => cb.onSaveImage());
    const perf = pane2.addFolder({ title: "performance", expanded: false });
    perf.addBinding(cb.stats, "fps", { readonly: true, view: "graph", min: 0, max: 144, label: "fps" });
    perf.addBinding(cb.stats, "fps", { readonly: true, label: "", format: (v3) => v3.toFixed(0) });
    perf.addBinding(cb.stats, "ms", { readonly: true, label: "frame (ms)", format: (v3) => v3.toFixed(1) });
    const debug2 = pane2.addFolder({ title: "debug buffers", expanded: false });
    cb.debugTiles.forEach((t2, i2) => {
      if (i2 > 0 && t2.sim !== cb.debugTiles[i2 - 1].sim) debug2.addBlade({ view: "separator" });
      debug2.addBinding(cb.debug, t2.key, { label: t2.label });
    });
    const controls = pane2.addFolder({ title: "Controls", expanded: false });
    const paletteBindings = (folder, which, schemeKey, seedKey) => {
      folder.addBinding(params2, schemeKey, {
        label: "scheme",
        options: Object.fromEntries(schemeNames.map((n2, i2) => [n2, i2]))
      }).on("change", (ev) => cb.onScheme(which, ev.value));
      folder.addBinding(params2, seedKey, { label: "palette seed", step: 1, min: 0 }).on("change", (ev) => cb.onSeed(which, ev.value));
      folder.addButton({ title: "re-roll palette" }).on("click", () => cb.onReroll(which));
    };
    paletteBindings(controls, 0, "scheme", "seed");
    controls.addBinding(params2, "paletteScale", { label: "palette scale", min: 0, max: 4 });
    controls.addBinding(params2, "paletteOffset", { label: "palette offset", min: -1, max: 1 });
    controls.addBinding(params2, "unify", { label: "unify palettes", min: 0, max: 1 });
    controls.addBinding(params2, "playing");
    controls.addBinding(params2, "react", { label: "audio react", min: 0, max: 3 });
    controls.addBinding(params2, "dark", { label: "dark mode" });
    const second = controls.addFolder({ title: "second palette", expanded: false });
    second.addBinding(params2, "secondPalette", { label: "alternate" });
    second.addBinding(params2, "switchTime", { label: "switch every (s)", min: 2, max: 120, step: 1 });
    paletteBindings(second, 1, "scheme2", "seed2");
    second.addButton({ title: "switch now" }).on("click", () => cb.onSwitch());
    const flow = controls.addFolder({ title: "current", expanded: false });
    flow.addBinding(params2, "speed", { min: 0, max: 3 });
    flow.addBinding(params2, "flowScale", { label: "swirl scale", min: 0.02, max: 0.3 });
    flow.addBinding(params2, "flowSpeed", { label: "flow speed", min: 0, max: 10 });
    flow.addBinding(params2, "evolve", { min: 0, max: 0.3 });
    flow.addBinding(params2, "drift", { min: -3, max: 3 });
    flow.addBinding(params2, "steer", { min: 0.2, max: 10 });
    flow.addBinding(params2, "spawnRadius", { label: "ribbon width", min: 0.1, max: 4 });
    flow.addBinding(params2, "lifeMin", { label: "life min (s)", min: 1, max: 30 });
    flow.addBinding(params2, "lifeMax", { label: "life max (s)", min: 1, max: 30 });
    const container = controls.addFolder({ title: "shape", expanded: false });
    container.addBinding(params2, "shape", {
      options: { slab: "slab", sphere: "sphere", torus: "torus", capsule: "capsule", "wave sheet": "wave" }
    });
    container.addBinding(params2, "shapeSize", { label: "size", min: 4, max: 48 });
    container.addBinding(params2, "cling", { min: 0, max: 1 });
    const prisms2 = controls.addFolder({ title: "prisms", expanded: false });
    prisms2.addBinding(params2, "count", { min: 1e3, max: params2.count, step: 1e3 }).on("change", () => cb.onCount());
    prisms2.addBinding(params2, "size", { min: 0.05, max: 1.2 });
    prisms2.addBinding(params2, "stretch", { min: 0, max: 4 });
    prisms2.addBinding(params2, "spread", { label: "colour spread", min: 0, max: 4 });
    prisms2.addBinding(params2, "shimmer", { label: "colour drift", min: 0, max: 0.2 });
    prisms2.addBinding(params2, "gloss", { min: 0, max: 2 });
    prisms2.addBinding(params2, "uniformity", { min: 0, max: 1 });
    const view = controls.addFolder({ title: "camera", expanded: false });
    view.addBinding(params2, "fov", { label: "fov (\xB0)", min: 10, max: 90 });
    view.addBinding(params2, "dof", { label: "depth of field" });
    view.addBinding(params2, "focus", { label: "focus (\xB1 target)", min: -40, max: 60 });
    view.addBinding(params2, "aperture", { min: 0, max: 12 });
    view.addBinding(params2, "maxBlur", { label: "max blur (px)", min: 1, max: 30 });
    const look = controls.addFolder({ title: "look", expanded: false });
    look.addBinding(params2, "lines", { label: "outlines", min: 0, max: 1 });
    look.addBinding(params2, "ao", { label: "occlusion", min: 0, max: 1.5 });
    look.addBinding(params2, "aoRadius", { label: "occlusion radius", min: 0.1, max: 3 });
    look.addBinding(params2, "fog", { label: "fog distance", min: 20, max: 400 });
    look.addBinding(params2, "nearFade", { label: "near fade", min: 0, max: 40 });
    return pane2;
  }

  // src/main.js
  var SHAPES = ["slab", "sphere", "torus", "capsule", "wave"];
  var TAU2 = Math.PI * 2;
  var COUNT = 5e4;
  var ROUTES = 28;
  var DEFAULT_SCHEME_IDX = Math.max(0, SCHEMES.findIndex((s3) => s3.name === "Convive"));
  var params = {
    scheme: DEFAULT_SCHEME_IDX,
    seed: 394234,
    // vibrant multi-colour roll matching reference image
    paletteScale: 1,
    paletteOffset: 0,
    unify: 0,
    // blends every ribbon toward one shared palette
    // a second palette the flow alternates with
    secondPalette: false,
    switchTime: 20,
    // seconds of (simulated) time between switches
    scheme2: SCHEMES.indexOf(pickScheme()),
    seed2: randomSeed(),
    preset: "",
    playing: true,
    speed: 1,
    react: 1.4,
    count: COUNT,
    // current
    flowScale: 0.08,
    flowSpeed: 3.6,
    evolve: 0.035,
    drift: 0.45,
    steer: 4,
    spawnRadius: 1.5,
    lifeMin: 6,
    lifeMax: 14,
    // prisms
    size: 0.34,
    stretch: 1.1,
    spread: 0.35,
    shimmer: 0.015,
    gloss: 1.1,
    uniformity: 0,
    // 1 = every prism the same size and shape
    nearFade: 0,
    // prisms closer than this dither away; 0 = off
    // camera
    fov: 35,
    dof: false,
    // depth of field
    focus: 0,
    // focal plane, relative to the orbit target's distance
    aperture: 4,
    maxBlur: 10,
    // css px
    // look
    lines: 0.75,
    ao: 1.25,
    aoRadius: 0.9,
    fog: 140,
    // container
    shape: "slab",
    shapeSize: 13,
    cling: 0,
    dark: true
  };
  var DEFAULTS = { ...params };
  var dpr = Math.min(window.devicePixelRatio, 2);
  var d3 = new l(Math.max(1, window.innerWidth), Math.max(1, window.innerHeight));
  var renderer = new _2({
    dpr,
    width: d3.width,
    height: d3.height,
    clearColour: [0, 0, 0, 0]
  });
  var { gl } = renderer;
  renderer.getExtension("EXT_color_buffer_float");
  document.body.appendChild(gl.canvas);
  var camera = new ge(
    {
      element: gl.canvas,
      target: new u(0, 0, 0),
      minDistance: 10,
      maxDistance: 140,
      ease: 0.12,
      inertia: 0.85
    },
    { fov: params.fov, near: 0.5, far: 400, aspect: d3.width / d3.height }
  );
  var DEFAULT_VIEW = { position: [0, 0, 58], target: [0, 0, 0] };
  camera.setPosition(...DEFAULT_VIEW.position);
  var boundsFor = (aspect) => [
    Math.max(14, 14 * aspect + 2),
    13,
    params.shapeSize * 2 / 3
  ];
  var paletteData = new Float32Array(4 * ROUTES * 2 * 4);
  var paletteTexture = new S(gl, {
    data: paletteData,
    width: 4,
    height: ROUTES * 2,
    format: gl.RGBA,
    internalFormat: gl.RGBA32F,
    type: gl.FLOAT,
    generateMipmaps: false,
    minFilter: gl.NEAREST,
    magFilter: gl.NEAREST,
    flipY: false
    // rows are routes; keep them where they were written
  });
  var slot = 0;
  function writeSlot(s3, rolled) {
    rolled.routes.forEach((r4, i2) => {
      const base = (s3 * ROUTES + i2) * 16;
      const alphas = [r4.length, r4.offset, r4.strength, r4.ambience];
      r4.coeffs.forEach(
        (v3, k2) => paletteData.set([...v3, alphas[k2]], base + k2 * 4)
      );
    });
    paletteTexture.needsUpdate = true;
  }
  var seeds = new Float32Array(COUNT * 4).map(Math.random);
  var positions = new Float32Array(COUNT * 4);
  var velocities = new Float32Array(COUNT * 4);
  for (let i2 = 0; i2 < COUNT; i2++) {
    positions[i2 * 4 + 3] = -Math.random() * params.lifeMax;
    velocities[i2 * 4 + 3] = 1;
  }
  var simUniforms = {
    u_time: new w({ name: "time", value: 0, kind: "float" }),
    u_dt: new w({ name: "dt", value: 0, kind: "float" }),
    u_routes: new w({ name: "routes", value: ROUTES, kind: "float" }),
    u_slot: new w({ name: "slot", value: slot, kind: "float" }),
    u_flowScale: new w({
      name: "flowScale",
      value: params.flowScale,
      kind: "float"
    }),
    u_flowSpeed: new w({
      name: "flowSpeed",
      value: params.flowSpeed,
      kind: "float"
    }),
    u_evolve: new w({
      name: "evolve",
      value: params.evolve,
      kind: "float"
    }),
    u_drift: new w({ name: "drift", value: params.drift, kind: "float" }),
    u_steer: new w({ name: "steer", value: params.steer, kind: "float" }),
    u_spawnRadius: new w({
      name: "spawnRadius",
      value: params.spawnRadius,
      kind: "float"
    }),
    u_life: new w({
      name: "life",
      value: [params.lifeMin, params.lifeMax],
      kind: "float_vec2"
    }),
    u_bounds: new w({
      name: "bounds",
      value: boundsFor(d3.width / d3.height),
      kind: "float_vec3"
    }),
    u_shape: new w({ name: "shape", value: 0, kind: "float" }),
    u_shapeSize: new w({
      name: "shapeSize",
      value: params.shapeSize,
      kind: "float"
    }),
    u_cling: new w({ name: "cling", value: params.cling, kind: "float" })
  };
  var simulation = new De(gl, {
    program: new P(gl, {
      vertex: simulate_vert_default,
      fragment: `#version 300 es
precision highp float;
out vec4 c;
void main() { c = vec4(0.); }`,
      uniforms: simUniforms,
      transformFeedbackVaryings: ["v_position", "v_velocity", "v_meta"]
    }),
    attributes: {
      a_position: { data: positions, size: 4, varying: "v_position" },
      a_velocity: { data: velocities, size: 4, varying: "v_velocity" },
      a_meta: { data: new Float32Array(COUNT * 4), size: 4, varying: "v_meta" }
    },
    staticAttributes: {
      a_seed: new V({ data: seeds, size: 4 })
    }
  });
  var uniforms = {
    u_time: simUniforms.u_time,
    u_palette: new w({
      name: "palette",
      value: paletteTexture,
      kind: "texture"
    }),
    u_routes: simUniforms.u_routes,
    u_size: new w({ name: "size", value: params.size, kind: "float" }),
    u_stretch: new w({
      name: "stretch",
      value: params.stretch,
      kind: "float"
    }),
    u_spread: new w({
      name: "spread",
      value: params.spread,
      kind: "float"
    }),
    u_shimmer: new w({
      name: "shimmer",
      value: params.shimmer,
      kind: "float"
    }),
    u_paletteScale: new w({
      name: "paletteScale",
      value: params.paletteScale,
      kind: "float"
    }),
    u_paletteOffset: new w({
      name: "paletteOffset",
      value: params.paletteOffset,
      kind: "float"
    }),
    u_unify: new w({ name: "unify", value: params.unify, kind: "float" }),
    u_gloss: new w({ name: "gloss", value: params.gloss, kind: "float" }),
    u_uniformity: new w({ name: "uniformity", value: params.uniformity, kind: "float" }),
    u_nearFade: new w({ name: "nearFade", value: params.nearFade, kind: "float" }),
    // post
    u_resolution: new w({
      name: "resolution",
      value: d3.scaleNew(dpr).array,
      kind: "float_vec2"
    }),
    u_dpr: new w({ name: "dpr", value: dpr, kind: "float" }),
    u_tanFov: new w({ name: "tanFov", value: 1, kind: "float" }),
    u_lines: new w({ name: "lines", value: params.lines, kind: "float" }),
    u_ao: new w({ name: "ao", value: params.ao, kind: "float" }),
    u_aoRadius: new w({
      name: "aoRadius",
      value: params.aoRadius,
      kind: "float"
    }),
    u_fog: new w({ name: "fog", value: params.fog, kind: "float" }),
    u_dark: new w({
      name: "dark",
      value: params.dark ? 1 : 0,
      kind: "float"
    }),
    u_fogStart: new w({ name: "fogStart", value: 0, kind: "float" }),
    u_bgA: new w({ name: "bgA", value: [1, 1, 1], kind: "float_vec3" }),
    u_bgB: new w({ name: "bgB", value: [0, 0, 0], kind: "float_vec3" }),
    u_bgC: new w({ name: "bgC", value: [0, 0, 0], kind: "float_vec3" }),
    u_bgD: new w({ name: "bgD", value: [0, 0, 0], kind: "float_vec3" }),
    u_bgP: new w({ name: "bgP", value: [0, 0, 1, 0], kind: "float_vec4" }),
    b_scene: new w({ name: "scene", value: null, kind: "texture" }),
    b_normal: new w({ name: "normal", value: null, kind: "texture" }),
    // depth of field
    u_focus: new w({ name: "focus", value: 58, kind: "float" }),
    u_aperture: new w({ name: "aperture", value: params.aperture, kind: "float" }),
    u_maxBlur: new w({ name: "maxBlur", value: params.maxBlur, kind: "float" }),
    b_composite: new w({ name: "composite", value: null, kind: "texture" })
  };
  var prismGeometry = new ke(gl);
  prismGeometry.addAttribute(
    "i_position",
    simulation.attribute("a_position", { instanced: 1 })
  );
  prismGeometry.addAttribute(
    "i_velocity",
    simulation.attribute("a_velocity", { instanced: 1 })
  );
  prismGeometry.addAttribute(
    "i_meta",
    simulation.attribute("a_meta", { instanced: 1 })
  );
  prismGeometry.addAttribute(
    "i_seed",
    new V({ data: seeds, size: 4, instanced: 1 })
  );
  prismGeometry.setInstancedCount(params.count);
  var scene = new m2();
  var prisms = new M(gl, {
    geometry: prismGeometry,
    program: new P(gl, {
      vertex: prism_vert_default,
      fragment: prism_frag_default,
      uniforms
    }),
    frustumCulled: false
  });
  prisms.setParent(scene);
  var targetOptions = {
    colour: 2,
    type: gl.FLOAT,
    format: gl.RGBA,
    internalFormat: gl.RGBA32F,
    minFilter: gl.NEAREST,
    magFilter: gl.NEAREST
  };
  var sceneTarget = new we(gl, {
    width: d3.width * dpr,
    height: d3.height * dpr,
    ...targetOptions
  });
  var postMesh = new M(gl, {
    geometry: new Oe(gl),
    program: new P(gl, {
      vertex: `#version 300 es
in vec3 position;
void main() { gl_Position = vec4(position, 1.0); }`,
      fragment: post_frag_default,
      uniforms,
      depthTest: false
    })
  });
  var compositeTarget = new we(gl, {
    width: d3.width * dpr,
    height: d3.height * dpr,
    type: gl.HALF_FLOAT,
    format: gl.RGBA,
    internalFormat: gl.RGBA16F,
    depth: false
  });
  var dofMesh = new M(gl, {
    geometry: new Oe(gl),
    program: new P(gl, {
      vertex: `#version 300 es
in vec3 position;
void main() { gl_Position = vec4(position, 1.0); }`,
      fragment: dof_frag_default,
      uniforms,
      depthTest: false
    })
  });
  var DEBUG_TILES = [
    { key: "position", label: "position (xyz \u2192 rgb)", sim: true },
    { key: "ageLife", label: "age / life", sim: true },
    { key: "velocity", label: "velocity", sim: true },
    { key: "meta", label: "meta (slot, generation)", sim: true },
    { key: "seed", label: "seed (static)", sim: true },
    { key: "scene", label: "scene colour" },
    { key: "depth", label: "depth" },
    { key: "normals", label: "normals" },
    { key: "composite", label: "dof composite" }
  ];
  var debug = Object.fromEntries(DEBUG_TILES.map((t2) => [t2.key, false]));
  var DEBUG_GRID = [400, Math.ceil(COUNT / 400)];
  var debugTarget = new we(gl, {
    width: DEBUG_GRID[0],
    height: DEBUG_GRID[1],
    colour: 4,
    type: gl.FLOAT,
    format: gl.RGBA,
    internalFormat: gl.RGBA32F,
    minFilter: gl.NEAREST,
    magFilter: gl.NEAREST,
    depth: false
  });
  var debugUniforms = {
    u_grid: new w({ name: "grid", value: DEBUG_GRID, kind: "float_vec2" }),
    u_rect: new w({ name: "rect", value: [0, 0, 0, 0], kind: "float_vec4" }),
    u_mode: new w({ name: "mode", value: 0, kind: "float" }),
    u_total: new w({ name: "total", value: COUNT, kind: "float" }),
    u_count: new w({ name: "count", value: params.count, kind: "float" }),
    u_speedRange: new w({ name: "speedRange", value: 1, kind: "float" }),
    u_bounds: simUniforms.u_bounds,
    u_fog: uniforms.u_fog,
    b_scene: uniforms.b_scene,
    b_normal: uniforms.b_normal,
    b_composite: uniforms.b_composite,
    ...Object.fromEntries(
      ["Position", "Velocity", "Meta", "Seed"].map((name, i2) => [
        `b_dbg${name}`,
        new w({
          name: `dbg${name}`,
          value: debugTarget.textures[i2],
          kind: "texture"
        })
      ])
    )
  };
  var debugPoints = new M(gl, {
    mode: gl.POINTS,
    geometry: new q(gl, {
      a_position: simulation.attribute("a_position"),
      a_velocity: simulation.attribute("a_velocity"),
      a_meta: simulation.attribute("a_meta"),
      a_seed: new V({ data: seeds, size: 4 })
    }),
    program: new P(gl, {
      vertex: debugPointsVert,
      fragment: debugPointsFrag,
      uniforms: debugUniforms,
      depthTest: false
    }),
    frustumCulled: false
  });
  var debugTile = new M(gl, {
    geometry: new Oe(gl),
    program: new P(gl, {
      vertex: debugTileVert,
      fragment: debugTileFrag,
      uniforms: debugUniforms,
      depthTest: false
    })
  });
  var debugLabels = document.createElement("div");
  debugLabels.className = "debug-tiles";
  document.body.appendChild(debugLabels);
  var debugLayout = [];
  var debugLayoutKey = "";
  function layoutDebug() {
    const shown = DEBUG_TILES.filter((t2) => debug[t2.key]);
    const key = `${shown.map((t2) => t2.key)} ${d3.width}x${d3.height}`;
    if (key === debugLayoutKey) return;
    debugLayoutKey = key;
    const gap = 8;
    const width = Math.round(Math.min(520, Math.max(320, d3.width * 0.32)));
    const right = Math.max(width + 2 * gap, d3.width - 300);
    let x2 = gap;
    let y3 = gap;
    let rowHeight = 0;
    debugLayout = shown.map((t2) => {
      const aspect = t2.sim ? DEBUG_GRID[1] / DEBUG_GRID[0] : d3.height / d3.width;
      const height = Math.round(width * aspect);
      if (x2 > gap && x2 + width > right) {
        x2 = gap;
        y3 += rowHeight + gap;
        rowHeight = 0;
      }
      const tile = { ...t2, mode: DEBUG_TILES.indexOf(t2), x: x2, y: y3, width, height };
      x2 += width + gap;
      rowHeight = Math.max(rowHeight, height);
      return tile;
    });
    debugLabels.replaceChildren(
      ...debugLayout.map((t2) => {
        const el = document.createElement("div");
        el.className = "debug-tile";
        el.dataset.key = t2.key;
        el.style.cssText = `left:${t2.x}px;top:${t2.y}px;width:${t2.width}px;height:${t2.height}px`;
        el.textContent = t2.label;
        return el;
      })
    );
  }
  function renderDebug() {
    layoutDebug();
    if (!debugLayout.length) return;
    if (debugLayout.some((t2) => t2.sim)) {
      renderer.render({ scene: debugPoints, target: debugTarget });
    }
    debugUniforms.u_count.value = params.count;
    debugUniforms.u_speedRange.value = params.flowSpeed + Math.abs(params.drift);
    for (const t2 of debugLayout) {
      const off = t2.key === "composite" && !params.dof;
      debugLabels.querySelector(`[data-key="${t2.key}"]`)?.classList.toggle("off", off);
      if (off) continue;
      debugUniforms.u_mode.value = t2.mode;
      debugUniforms.u_rect.value = [
        t2.x / d3.width * 2 - 1,
        1 - (t2.y + t2.height) / d3.height * 2,
        (t2.x + t2.width) / d3.width * 2 - 1,
        1 - t2.y / d3.height * 2
      ];
      renderer.render({ scene: debugTile, clear: false });
    }
  }
  var bgTarget = null;
  var PALETTE_KEYS = [
    ["scheme", "seed"],
    ["scheme2", "seed2"]
  ];
  var palettes = [
    { scheme: -1, seed: -1 },
    { scheme: -1, seed: -1 }
  ];
  var showing = 0;
  var switchClock = 0;
  function show(which) {
    showing = which;
    switchClock = 0;
    const { scheme: scheme2, seed } = palettes[which];
    const rolled = rollScheme(SCHEMES[scheme2], ROUTES, seed);
    slot = 1 - slot;
    writeSlot(slot, rolled);
    simUniforms.u_slot.value = slot;
    const { coeffs: coeffs2, length, offset, strength, ambience } = rolled.bg;
    bgTarget = [...coeffs2, [length, offset, strength, ambience]];
  }
  function setPalette(which, index, seed = randomSeed()) {
    const [schemeKey, seedKey] = PALETTE_KEYS[which];
    params[schemeKey] = index;
    params[seedKey] = seed;
    palettes[which] = { scheme: index, seed };
    if (which === showing) show(which);
    pane?.refresh();
  }
  var NOT_PRESET = ["playing", "preset"];
  var round = (v3) => typeof v3 === "number" ? Math.round(v3 * 1e4) / 1e4 : v3;
  function presetFromParams() {
    const preset = {};
    for (const [key, value] of Object.entries(params)) {
      if (NOT_PRESET.includes(key)) continue;
      preset[key] = key === "scheme" || key === "scheme2" ? SCHEMES[value].name : round(value);
    }
    preset.camera = {
      position: camera.position.array.map(round),
      target: camera.target.array.map(round)
    };
    return preset;
  }
  var PRESET_MOVE = 2.5;
  var cameraMove = null;
  var easeInOut = (k2) => k2 < 0.5 ? 4 * k2 * k2 * k2 : 1 - (-2 * k2 + 2) ** 3 / 2;
  function orbitOf(position, target) {
    const o3 = [0, 1, 2].map((i2) => position[i2] - target[i2]);
    const radius = Math.hypot(...o3);
    return {
      radius,
      theta: Math.atan2(o3[0], o3[2]),
      phi: Math.acos(Math.min(Math.max(o3[1] / radius, -1), 1)),
      target: [...target]
    };
  }
  function moveCamera({ position, target }, animate = true) {
    camera.sphericalDelta.theta = camera.sphericalDelta.phi = 0;
    camera.panDelta.reset(0, 0, 0);
    const to = orbitOf(position, target);
    if (!animate) {
      camera.target.reset(...target);
      camera.setPosition(...position);
      return;
    }
    const from = orbitOf(camera.position.array, camera.target.array);
    const turn = ((to.theta - from.theta) % TAU2 + TAU2 * 1.5) % TAU2 - Math.PI;
    to.theta = from.theta + turn;
    cameraMove = { from, to, t: 0 };
  }
  function updateCameraMove(dt) {
    if (!cameraMove) return;
    const { from, to } = cameraMove;
    cameraMove.t = Math.min(1, cameraMove.t + dt / PRESET_MOVE);
    const k2 = cameraMove.t;
    const e11 = easeInOut(k2);
    const lerp = (a2, b3) => a2 + (b3 - a2) * e11;
    const radius = lerp(from.radius, to.radius);
    const theta = lerp(from.theta, to.theta);
    const phi = lerp(from.phi, to.phi);
    const target = from.target.map((v3, i2) => lerp(v3, to.target[i2]));
    const r4 = radius * Math.sin(phi);
    camera.target.reset(...target);
    camera.setPosition(
      target[0] + r4 * Math.sin(theta),
      target[1] + radius * Math.cos(phi),
      target[2] + r4 * Math.cos(theta)
    );
    if (k2 >= 1) cameraMove = null;
  }
  for (const type of ["pointerdown", "wheel", "touchstart"]) {
    gl.canvas.addEventListener(type, () => cameraMove = null, {
      passive: true
    });
  }
  var settingsMove = null;
  function moveSettings(values, animate) {
    const from = {};
    const to = {};
    for (const [key, value] of Object.entries(values)) {
      if (!(key in params) || NOT_PRESET.includes(key)) continue;
      if (animate && typeof value === "number" && typeof params[key] === "number") {
        from[key] = params[key];
        to[key] = key === "count" ? Math.min(value, COUNT) : value;
      } else params[key] = value;
    }
    settingsMove = { from, to, t: 0 };
  }
  function updateSettingsMove(dt) {
    if (!settingsMove) return;
    const { from, to } = settingsMove;
    settingsMove.t = Math.min(1, settingsMove.t + dt / PRESET_MOVE);
    const e11 = easeInOut(settingsMove.t);
    for (const key in to) {
      const v3 = from[key] + (to[key] - from[key]) * e11;
      params[key] = key === "count" ? Math.round(v3) : v3;
    }
    prismGeometry.setInstancedCount(params.count);
    pane.refresh();
    if (settingsMove.t >= 1) settingsMove = null;
  }
  function applyPreset(name, animate = true) {
    const preset = PRESETS[name];
    if (!preset) return;
    const { scheme: scheme2, seed, scheme2: scheme22, seed2, camera: view, ...rest } = { ...DEFAULTS, ...preset };
    moveCamera(view?.position && view?.target ? view : DEFAULT_VIEW, animate);
    moveSettings(rest, animate);
    params.count = Math.min(params.count, COUNT);
    prismGeometry.setInstancedCount(params.count);
    const indexOf = (n2, fallback) => {
      const i2 = SCHEMES.findIndex((s3) => s3.name === n2);
      return i2 >= 0 ? i2 : fallback;
    };
    showing = 0;
    setPalette(1, indexOf(preset.scheme2, params.scheme2), preset.seed2 ?? randomSeed());
    setPalette(0, indexOf(preset.scheme, params.scheme), preset.seed ?? randomSeed());
    params.preset = name;
    pane.refresh();
  }
  async function copyPreset() {
    const body = JSON.stringify(presetFromParams(), null, 2).replace(
      /\n/g,
      "\n  "
    );
    const entry = `  "untitled": ${body},
`;
    try {
      await navigator.clipboard.writeText(entry);
      return true;
    } catch {
      console.log(entry);
      return false;
    }
  }
  function resize() {
    if (window.innerWidth < 2 || window.innerHeight < 2) return;
    d3.reset(window.innerWidth, window.innerHeight);
    renderer.dimensions = d3;
    uniforms.u_resolution.value = d3.scaleNew(dpr).array;
    camera.perspective({ aspect: d3.width / d3.height });
    sceneTarget.resize(d3.width * dpr, d3.height * dpr);
    compositeTarget.resize(d3.width * dpr, d3.height * dpr);
  }
  window.addEventListener("resize", resize);
  var time = 0;
  var stats = { fps: 60, ms: 16.7 };
  var saveImage = false;
  function downloadFrame() {
    gl.canvas.toBlob((blob) => {
      if (!blob) return;
      const a2 = document.createElement("a");
      a2.href = URL.createObjectURL(blob);
      const stamp = (/* @__PURE__ */ new Date()).toISOString().slice(0, 19).replace(/[:T]/g, "-");
      a2.download = `prism-currents-${stamp}.png`;
      a2.click();
      setTimeout(() => URL.revokeObjectURL(a2.href), 1e3);
    }, "image/png");
  }
  var pane = createControls(
    params,
    SCHEMES.map((s3) => s3.name),
    {
      stats,
      presetNames: Object.keys(PRESETS),
      // the pane reports its own refreshes as changes, so only act on real ones
      onScheme: (which, i2) => i2 !== palettes[which].scheme && setPalette(which, i2),
      onSeed: (which, seed) => seed !== palettes[which].seed && setPalette(which, palettes[which].scheme, seed),
      onReroll: (which) => setPalette(which, palettes[which].scheme),
      onSwitch: () => params.secondPalette && show(1 - showing),
      onCount: () => prismGeometry.setInstancedCount(params.count),
      onPreset: applyPreset,
      onCopyPreset: copyPreset,
      onSaveImage: () => saveImage = true,
      debug,
      debugTiles: DEBUG_TILES
    }
  );
  pane.element.addEventListener("pointerdown", () => settingsMove = null);
  window.addEventListener("keydown", (e11) => {
    if (e11.target instanceof HTMLInputElement) return;
    if ((e11.ctrlKey || e11.metaKey) && e11.code === "KeyC") {
      if (getSelection()?.toString()) return;
      e11.preventDefault();
      copyPreset().then((ok) => ok && console.info("preset copied"));
      return;
    }
    if (e11.code === "Space") {
      params.playing = !params.playing;
      pane.refresh();
    }
    if (e11.code === "KeyR") setPalette(showing, palettes[showing].scheme);
    if (e11.code === "KeyD") {
      params.dark = !params.dark;
      pane.refresh();
    }
  });
  function syncSimUniforms() {
    for (const key of [
      "flowScale",
      "flowSpeed",
      "evolve",
      "drift",
      "steer",
      "spawnRadius",
      "shapeSize",
      "cling"
    ]) {
      simUniforms[`u_${key}`].value = params[key];
    }
    simUniforms.u_bounds.value = boundsFor(d3.width / d3.height);
    simUniforms.u_life.value = [
      params.lifeMin,
      Math.max(params.lifeMin + 0.5, params.lifeMax)
    ];
    simUniforms.u_shape.value = Math.max(0, SHAPES.indexOf(params.shape));
  }
  function step(dt) {
    time += dt;
    simUniforms.u_time.value = time;
    simUniforms.u_dt.value = dt;
    simulation.step();
  }
  var initial = new URLSearchParams(location.search).get("preset");
  if (initial && PRESETS[initial]) applyPreset(initial, false);
  else {
    setPalette(1, params.scheme2, params.seed2);
    setPalette(0, params.scheme, params.seed);
  }
  bgTarget.forEach(
    (v3, i2) => uniforms[["u_bgA", "u_bgB", "u_bgC", "u_bgD", "u_bgP"][i2]].value = [...v3]
  );
  syncSimUniforms();
  for (let i2 = 0; i2 < 75; i2++) step(0.2);
  var audio = {
    connected: false,
    playingAudio: false,
    paused: false,
    mode: "audio reactive",
    bass: 0,
    mid: 0,
    treb: 0,
    level: 0,
    kick: 0
  };
  window.__audio = audio;
  window.__prismDebug = { audio, params, getTime: () => time };
  if (window.parent && window.parent !== window) {
    window.parent.postMessage(
      {
        type: "prism-ready",
        presets: Object.keys(PRESETS),
        schemes: SCHEMES.map((s3) => s3.name),
        shapes: SHAPES
      },
      "*"
    );
  }
  window.addEventListener("message", (e11) => {
    const msg = e11.data;
    if (!msg || typeof msg !== "object") return;
    if (msg.type === "resize") {
      resize();
      return;
    }
    if (msg.type === "audio" || msg.type === "bands") {
      const b3 = msg.bands || {};
      audio.connected = true;
      audio.bass = Number.isFinite(b3.bass) ? b3.bass : 0;
      audio.mid = Number.isFinite(b3.mid) ? b3.mid : 0;
      audio.treb = Number.isFinite(b3.treb) ? b3.treb : 0;
      audio.level = Number.isFinite(b3.level) ? b3.level : 0;
      audio.kick = Number.isFinite(b3.kick) ? b3.kick : 0;
      if (typeof msg.playingAudio === "boolean") audio.playingAudio = msg.playingAudio;
      if (typeof msg.paused === "boolean") audio.paused = msg.paused;
      if (typeof msg.mode === "string") audio.mode = msg.mode;
      return;
    }
    if (msg.type === "params" && msg.values) {
      const v3 = msg.values;
      if (typeof v3.preset === "string" && PRESETS[v3.preset]) {
        applyPreset(v3.preset, true);
      }
      if (typeof v3.scheme === "string") {
        const idx = SCHEMES.findIndex((s3) => s3.name === v3.scheme);
        if (idx >= 0) setPalette(showing, idx);
      }
      if (v3.reroll) {
        setPalette(showing, palettes[showing].scheme);
      }
      if (typeof v3.shape === "string" && SHAPES.includes(v3.shape)) {
        params.shape = v3.shape;
      }
      if (typeof v3.dark === "boolean") params.dark = v3.dark;
      for (const k2 of [
        "speed",
        "react",
        "size",
        "flowScale",
        "flowSpeed",
        "evolve",
        "drift",
        "stretch",
        "spread",
        "shimmer",
        "gloss",
        "lines",
        "ao",
        "shapeSize",
        "cling"
      ]) {
        if (typeof v3[k2] === "number" && Number.isFinite(v3[k2])) params[k2] = v3[k2];
      }
      pane?.refresh();
    }
  });
  var mix = (a2, b3, t2) => a2.map((v3, i2) => v3 + (b3[i2] - v3) * t2);
  var last = performance.now();
  var smoothKick = 0;
  function frame(now) {
    requestAnimationFrame(frame);
    const raw = (now - last) / 1e3;
    const dt = Math.min(0.1, raw);
    last = now;
    if (raw > 0) {
      stats.ms += (raw * 1e3 - stats.ms) * 0.1;
      stats.fps = 1e3 / stats.ms;
    }
    smoothKick = Math.max(audio.kick, smoothKick * Math.exp(-dt * 9));
    const k2 = Math.min(3, Math.max(0, Number.isFinite(params.react) ? params.react : 1.4));
    const kSoft = Math.min(k2, 2);
    const hostPaused = audio.connected && audio.paused;
    const allowMove = params.playing && !hostPaused;
    let tdt = 0;
    const hasSound = audio.playingAudio && (audio.level > 4e-3 || smoothKick > 0.01);
    if (allowMove) {
      const baseDt = Math.min(dt, 1 / 30) * params.speed;
      if (!audio.connected || audio.mode === "auto") {
        tdt = baseDt;
      } else if (audio.mode === "mixed") {
        tdt = baseDt * (0.35 + (audio.level * 1.3 + smoothKick * 1.5) * kSoft);
      } else {
        tdt = hasSound ? baseDt * (0.3 + (audio.level * 1.4 + audio.bass * 0.9 + smoothKick * 1.6) * kSoft) : 0;
      }
    }
    updateSettingsMove(dt);
    syncSimUniforms();
    if (audio.connected && audio.mode !== "auto" && hasSound) {
      simUniforms.u_flowSpeed.value = params.flowSpeed * (1 + (audio.bass * 0.65 + smoothKick * 0.85) * kSoft);
      simUniforms.u_evolve.value = params.evolve * (1 + (audio.mid * 1.4 + smoothKick * 1.8) * kSoft);
      simUniforms.u_drift.value = params.drift + (audio.treb * 0.7 - audio.bass * 0.3) * kSoft;
      simUniforms.u_spawnRadius.value = params.spawnRadius * (1 + audio.mid * 0.25 * kSoft);
      simUniforms.u_flowScale.value = params.flowScale * (1 + audio.bass * 0.18 * kSoft);
    }
    if (tdt > 0) step(tdt);
    if (params.secondPalette) {
      switchClock += tdt;
      if (switchClock >= params.switchTime) show(1 - showing);
    } else if (showing === 1) show(0);
    const kb = 1 - Math.exp(-dt * 0.6);
    ["u_bgA", "u_bgB", "u_bgC", "u_bgD", "u_bgP"].forEach((key, i2) => {
      uniforms[key].value = mix(uniforms[key].value, bgTarget[i2], kb);
    });
    uniforms.u_dark.value += ((params.dark ? 1 : 0) - uniforms.u_dark.value) * (1 - Math.exp(-dt * 3));
    document.documentElement.classList.toggle("dark", params.dark);
    for (const key of [
      "size",
      "stretch",
      "spread",
      "shimmer",
      "paletteScale",
      "paletteOffset",
      "unify",
      "gloss",
      "uniformity",
      "nearFade",
      "lines",
      "ao",
      "aoRadius",
      "fog",
      "aperture",
      "maxBlur"
    ]) {
      uniforms[`u_${key}`].value = params[key];
    }
    if (audio.connected && audio.mode !== "auto" && hasSound) {
      uniforms.u_size.value = params.size * (1 + (audio.bass * 0.22 + smoothKick * 0.25) * kSoft);
      uniforms.u_stretch.value = params.stretch * (1 + (audio.bass * 0.35 + smoothKick * 0.45) * kSoft);
      uniforms.u_shimmer.value = params.shimmer + audio.treb * 0.04 * kSoft;
      uniforms.u_gloss.value = Math.min(2, params.gloss + audio.treb * 0.5 * kSoft);
      uniforms.u_paletteOffset.value = params.paletteOffset + (audio.mid * 0.08 + smoothKick * 0.06) * kSoft;
    }
    updateCameraMove(dt);
    if (camera.fov !== params.fov) camera.perspective({ fov: params.fov });
    camera.update();
    uniforms.u_fogStart.value = Math.max(
      0,
      camera.position.distance(camera.target) - 10
    );
    uniforms.u_tanFov.value = Math.tan(camera.fov * Math.PI / 360);
    uniforms.u_focus.value = Math.max(
      1,
      camera.position.distance(camera.target) + params.focus
    );
    renderer.render({ scene, camera, target: sceneTarget });
    uniforms.b_scene.value = sceneTarget.textures[0];
    uniforms.b_normal.value = sceneTarget.textures[1];
    if (params.dof) {
      renderer.render({ scene: postMesh, target: compositeTarget, clear: false });
      uniforms.b_composite.value = compositeTarget.textures[0];
      renderer.render({ scene: dofMesh, clear: false });
    } else renderer.render({ scene: postMesh, clear: false });
    if (saveImage) {
      saveImage = false;
      downloadFrame();
    } else renderDebug();
  }
  requestAnimationFrame(frame);
})();
/*! Bundled license information:

tweakpane/dist/tweakpane.js:
  (*! Tweakpane 4.0.5 (c) 2016 cocopon, licensed under the MIT license. *)
*/
