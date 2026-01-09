# 第一章 流体流动

## 1.1 流体静力学

### 压力表示方法
流体的压力可以用绝对压力、表压或真空度来表示。

<ReciteCard>

**绝对压力 = 表压 + 大气压**

**绝对压力 = 大气压 - 真空度**

</ReciteCard>

### 流体静力学基本方程
对于静止流体，压力随深度变化的关系为：

<ReciteCard>

$$
P = P_0 + \rho g h
$$

其中：
- $P$：深度 $h$ 处的压力
- $P_0$：表面压力
- $\rho$：流体密度
- $g$：重力加速度
- $h$：深度

</ReciteCard>

### U型管压差计
用于测量两点间压力差的常用装置：

<ReciteCard>

$$
\Delta P = (\rho_m - \rho) g R
$$

式中：
- $\rho_m$：指示液密度
- $\rho$：被测流体密度
- $R$：U型管读数差

</ReciteCard>

---

## 1.2 流体动力学

### 连续性方程
对于不可压缩流体，质量守恒定律的表达式：

<ReciteCard>

$$
u_1 A_1 = u_2 A_2 = V
$$

即流速与截面积成反比。

</ReciteCard>

### 伯努利方程
在恒定流动中，理想流体且不可压缩时的机械能守恒方程：

<ReciteCard>

$$
z_1 + \frac{P_1}{\rho g} + \frac{u_1^2}{2g} = z_2 + \frac{P_2}{\rho g} + \frac{u_2^2}{2g} + h_f
$$

各项物理意义：
- $z$：位压头（位置高度）
- $\frac{P}{\rho g}$：静压头（压力高度）
- $\frac{u^2}{2g}$：动压头（速度高度）
- $h_f$：压头损失

</ReciteCard>

### 雷诺数与流态
判断流体流动状态的准则：

<ReciteCard>

$$
Re = \frac{\rho u d}{\mu}
$$

- $Re < 2000$：层流
- $2000 < Re < 4000$：过渡区
- $Re > 4000$：湍流

</ReciteCard>

### 沿程阻力计算
达西-魏斯巴赫公式：

<ReciteCard>

$$
h_f = \lambda \frac{L}{d} \frac{u^2}{2g}
$$

式中 $\lambda$ 为沿程阻力系数，与 $Re$ 和管壁粗糙度有关。

</ReciteCard>
